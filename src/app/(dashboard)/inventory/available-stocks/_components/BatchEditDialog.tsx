"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SupplierSuggestionBox } from "@/app/(dashboard)/inventory/_components/SupplierSuggestionBox";
import type { BatchDetailPayload, SupplierSuggestion } from "@/app/lib/definitions";
import { handleServerAction } from "@/app/lib/utils";
import { searchSuppliers, updateBatch } from "@/app/lib/actions";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";

type Props = {
  batchId: string;
  initial: BatchDetailPayload;
};

export function BatchEditDialog({ batchId, initial }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const [number, setNumber] = useState(initial.number);
  const [expiry, setExpiry] = useState(initial.expiryDate);
  const [stockDate, setStockDate] = useState(initial.stockDate);
  const [wholesalePrice, setWholesalePrice] = useState(String(initial.wholesalePrice));
  const [retailPrice, setRetailPrice] = useState(String(initial.retailPrice));
  const [fullAmount, setFullAmount] = useState(String(initial.fullAmount));
  const [remainingQuantity, setRemainingQuantity] = useState(
    String(initial.remainingQuantity),
  );
  const [supplierId, setSupplierId] = useState(initial.supplierId);
  const [supplierName, setSupplierName] = useState(initial.supplier);
  const [supplierSuggestions, setSupplierSuggestions] = useState<SupplierSuggestion[]>(
    [],
  );
  const [showSupplierSuggestions, setShowSupplierSuggestions] = useState(false);
  const [supplierConfirmed, setSupplierConfirmed] = useState(true);

  useEffect(() => {
    if (!open) return;
    setNumber(initial.number);
    setExpiry(initial.expiryDate);
    setStockDate(initial.stockDate);
    setWholesalePrice(String(initial.wholesalePrice));
    setRetailPrice(String(initial.retailPrice));
    setFullAmount(String(initial.fullAmount));
    setRemainingQuantity(String(initial.remainingQuantity));
    setSupplierId(initial.supplierId);
    setSupplierName(initial.supplier);
    setSupplierSuggestions([]);
    setShowSupplierSuggestions(false);
    setSupplierConfirmed(true);
  }, [open, initial]);

  const handleSupplierSearch = useCallback(async (query: string) => {
    try {
      const results = await searchSuppliers(query);
      setSupplierSuggestions(results);
    } catch {
      setSupplierSuggestions([]);
    }
  }, []);

  const onSupplierInputChange = (value: string) => {
    setSupplierName(value);
    if (value.trim() === initial.supplier.trim()) {
      setSupplierId(initial.supplierId);
      setSupplierConfirmed(true);
    } else {
      setSupplierConfirmed(false);
    }
    if (value.length >= 2) {
      void handleSupplierSearch(value);
      setShowSupplierSuggestions(true);
    } else {
      setSupplierSuggestions([]);
      setShowSupplierSuggestions(false);
    }
  };

  const handleSupplierSelect = (suggestion: SupplierSuggestion) => {
    setSupplierId(suggestion.id);
    setSupplierName(suggestion.name);
    setSupplierConfirmed(true);
    setShowSupplierSuggestions(false);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplierConfirmed) {
      toast.error("Choose a supplier from the suggestions list.");
      return;
    }
    const idNum = Number(batchId);
    const result = await handleServerAction(
      () =>
        updateBatch(idNum, {
          number,
          expiry,
          stockDate,
          wholesalePrice,
          retailPrice,
          supplierId,
          fullAmount,
          remainingQuantity,
        }),
      { loadingMessage: "Saving batch...", successMessage: "Batch updated" },
    );
    if (result.success) {
      setOpen(false);
      router.refresh();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 shrink-0">
          <Pencil className="size-4" />
          Edit batch
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit batch details</DialogTitle>
          <p className="text-sm text-muted-foreground font-normal">
            Drug, brand, type, and concentration are fixed for this batch; add a new batch to change those.
          </p>
        </DialogHeader>

        <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm space-y-1">
          <div>
            <span className="text-muted-foreground">Drug: </span>
            {initial.drugName}
          </div>
          <div>
            <span className="text-muted-foreground">Brand: </span>
            {initial.drugBrandName}
          </div>
          <div>
            <span className="text-muted-foreground">Type: </span>
            {initial.drugType}
          </div>
          <div>
            <span className="text-muted-foreground">Concentration: </span>
            {initial.unitConcentration} mg
          </div>
          <div>
            <span className="text-muted-foreground">Status: </span>
            {initial.status} (change status using the buttons at the bottom of this page)
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="batch-number" className="block text-sm font-medium mb-1">
              Batch number
            </label>
            <Input
              id="batch-number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              required
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="batch-expiry" className="block text-sm font-medium mb-1">
                Expiry
              </label>
              <Input
                id="batch-expiry"
                type="date"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="batch-stock" className="block text-sm font-medium mb-1">
                Stock date
              </label>
              <Input
                id="batch-stock"
                type="date"
                value={stockDate}
                onChange={(e) => setStockDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="relative">
            <label htmlFor="batch-supplier" className="block text-sm font-medium mb-1">
              Supplier
            </label>
            <Input
              id="batch-supplier"
              value={supplierName}
              onChange={(e) => onSupplierInputChange(e.target.value)}
              required
              autoComplete="off"
            />
            <SupplierSuggestionBox
              suggestions={supplierSuggestions}
              visible={showSupplierSuggestions}
              onSelect={handleSupplierSelect}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="batch-wholesale" className="block text-sm font-medium mb-1">
                Wholesale price
              </label>
              <Input
                id="batch-wholesale"
                type="number"
                step="any"
                min={0}
                value={wholesalePrice}
                onChange={(e) => setWholesalePrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="batch-retail" className="block text-sm font-medium mb-1">
                Retail price
              </label>
              <Input
                id="batch-retail"
                type="number"
                step="any"
                min={0}
                value={retailPrice}
                onChange={(e) => setRetailPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="batch-full" className="block text-sm font-medium mb-1">
                Full amount
              </label>
              <Input
                id="batch-full"
                type="number"
                step="any"
                min={0}
                value={fullAmount}
                onChange={(e) => setFullAmount(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="batch-remaining" className="block text-sm font-medium mb-1">
                Remaining quantity
              </label>
              <Input
                id="batch-remaining"
                type="number"
                step="any"
                value={remainingQuantity}
                onChange={(e) => setRemainingQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
