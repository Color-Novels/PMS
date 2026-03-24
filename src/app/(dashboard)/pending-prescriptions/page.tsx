import {getPendingPrescriptions} from "@/app/lib/actions/pending-prescriptions";
import PendingPrescriptionsTable from "@/app/(dashboard)/pending-prescriptions/_components/PendingPrescriptionsTable";
import {verifySession} from "@/app/lib/sessions";

export default async function PendingPrescriptionsPage({
    searchParams,
}: {
    searchParams: Promise<{
        search?: string;
        startDate?: string;
        endDate?: string;
    }>;
}) {
    const session = await verifySession();
    const resolvedSearchParams = await searchParams;

    const filters = {
        searchQuery: resolvedSearchParams.search,
        startDate: resolvedSearchParams.startDate ? new Date(resolvedSearchParams.startDate) : undefined,
        endDate: resolvedSearchParams.endDate ? new Date(resolvedSearchParams.endDate) : undefined,
    };

    const prescriptions = await getPendingPrescriptions(filters);

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Pending Prescriptions</h1>
                <p className="text-gray-600 mt-2">
                    {session.role === "NURSE" 
                        ? "View and process prescriptions waiting for medicine dispensing"
                        : "View all prescriptions that are pending medicine dispensing"
                    }
                </p>
            </div>

            <PendingPrescriptionsTable
                prescriptions={prescriptions}
                initialFilters={{
                    search: resolvedSearchParams.search || "",
                    startDate: resolvedSearchParams.startDate || "",
                    endDate: resolvedSearchParams.endDate || "",
                }}
                userRole={session.role}
            />
        </div>
    );
}
