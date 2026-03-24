"use client";

import {useRouter, useSearchParams} from "next/navigation";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Search, Pill} from "lucide-react";
import Link from "next/link";
import {calcAge} from "@/app/lib/utils";
import {format} from "date-fns";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {Card} from "@/components/ui/card";
import {useState, useTransition} from "react";
import {Role} from "@prisma/client";

type PrescriptionItem = {
    id: number;
    time: Date;
    patient: {
        id: number;
        name: string;
        telephone: string;
        gender: string;
        birthDate: Date | null;
    };
    _count: {
        issues: number;
    };
};

interface PendingPrescriptionsTableProps {
    prescriptions: PrescriptionItem[];
    initialFilters: {
        search: string;
        startDate: string;
        endDate: string;
    };
    userRole: Role;
}

export default function PendingPrescriptionsTable({
    prescriptions,
    initialFilters,
    userRole,
}: PendingPrescriptionsTableProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const [search, setSearch] = useState(initialFilters.search);
    const [startDate, setStartDate] = useState(initialFilters.startDate);
    const [endDate, setEndDate] = useState(initialFilters.endDate);

    const handleFilter = () => {
        const params = new URLSearchParams(searchParams);
        
        if (search) {
            params.set("search", search);
        } else {
            params.delete("search");
        }
        
        if (startDate) {
            params.set("startDate", startDate);
        } else {
            params.delete("startDate");
        }
        
        if (endDate) {
            params.set("endDate", endDate);
        } else {
            params.delete("endDate");
        }

        startTransition(() => {
            router.push(`/pending-prescriptions?${params.toString()}`);
        });
    };

    const handleReset = () => {
        setSearch("");
        setStartDate("");
        setEndDate("");
        startTransition(() => {
            router.push("/pending-prescriptions");
        });
    };

    return (
        <div className="space-y-4">
            {/* Filters */}
            <Card className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Search Patient
                        </label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <Input
                                placeholder="Search by patient name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10"
                                onKeyDown={(e) => e.key === "Enter" && handleFilter()}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Start Date
                        </label>
                        <Input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            End Date
                        </label>
                        <Input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex gap-2 mt-4">
                    <Button onClick={handleFilter} disabled={isPending}>
                        <Search size={16} className="mr-2" />
                        Filter
                    </Button>
                    <Button variant="outline" onClick={handleReset} disabled={isPending}>
                        Reset
                    </Button>
                </div>
            </Card>

            {/* Table */}
            <Card>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Patient Name</TableHead>
                            <TableHead>Age / Gender</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Prescription Time</TableHead>
                            <TableHead>Medicines</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {prescriptions.length > 0 ? (
                            prescriptions.map((prescription) => (
                                <TableRow key={prescription.id} className="hover:bg-gray-50">
                                    <TableCell className="font-medium">
                                        {prescription.patient.name}
                                    </TableCell>
                                    <TableCell>
                                        {prescription.patient.birthDate && calcAge(prescription.patient.birthDate)} yrs / {prescription.patient.gender}
                                    </TableCell>
                                    <TableCell>{prescription.patient.telephone}</TableCell>
                                    <TableCell>
                                        {format(new Date(prescription.time), "MMM dd, yyyy HH:mm")}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Pill size={16} className="text-primary-600" />
                                            <span>{prescription._count.issues} items</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Link
                                            href={`/patients/${prescription.patient.id}/prescriptions/${prescription.id}`}
                                        >
                                            <Button size="sm" variant="default">
                                                {userRole === "NURSE" ? "Issue Medicines" : "View Details"}
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                    No pending prescriptions found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </Card>

            {/* Summary */}
            <div className="text-sm text-gray-600">
                Showing {prescriptions.length} pending prescription{prescriptions.length !== 1 ? "s" : ""}
            </div>
        </div>
    );
}
