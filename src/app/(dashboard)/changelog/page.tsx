// app/changelog/page.tsx

import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"

// More customer-friendly changelog with clear versioning and update types

const changelog = [
    {
        version: "1.4",
        date: "2026-05-02",
        updates: [
            {
                type: "Added",
                description:
                    "Edit batch from the batch detail page: dialog for batch number, dates, wholesale/retail price, supplier, and quantities. Drug, brand, type, concentration, and status stay read-only in the dialog (status still via existing buttons).",
            },
            {
                type: "Changed",
                description:
                    "Extended batch detail payload and server `updateBatch` action with validation and cache revalidation; status changes now also refresh inventory list routes.",
            },
            {
                type: "Changed",
                description:
                    "Prescribing from inventory no longer blocks when quantity exceeds stock—shows a warning. Nurses can assign a batch anyway; completing the Rx may decrement remaining quantity below zero.",
            },
            {
                type: "Added",
                description:
                    "Batch assignment UI warns when chosen batch has less on hand than the line quantity; badges highlight negative or shortfall stock.",
            },
            {
                type: "Fixed",
                description:
                    "Batch “mark completed” action restores selection if the server request fails.",
            },
            {
                type: "Changed",
                description:
                    "Batch edit and inventory lists support negative remaining quantity where applicable; edits still enforce full amount versus remaining consistency.",
            },
        ],
    },
    {
        version: "1.3",
        date: "2026-03-24",
        updates: [
            { type: "Removed", description: "Removed the overengineered Queue system: dropped Queue and QueueEntry models and deleted queue-related UI and actions." },
            { type: "Added", description: "Pending Prescriptions page accessible to nurses and doctors. List PENDING prescriptions with date/search filters and direct actions to issue medicines or view details." },
            { type: "Removed", description: "Removed Pusher-based real-time queue updates; switched to manual refresh for pending prescriptions." },
            { type: "Changed", description: "Applied Prisma migration to remove Queue and QueueEntry tables (migration: 20260324170613_remove_queue_system)." },
            { type: "Changed", description: "Cleaned frontend and backend: deleted /queue pages, removed Add to Queue flows, updated sidebar and TopBar to simplify nurse workflows." }
        ]
    },

    {
        version: "1.2",
        date: "2025-09-05",
        updates: [
            {
                type: "Added", description: "Added `per pack` notation for add to inventory"
            },
            {
                type: "Removed",
                description: "Removed validation issue from inventory on prescription"
            }
        ]
    },
    {
        version: "1.1",
        date: "2025-05-06",
        updates: [
            {type: "Added", description: "Topical medication support with medication type toggle."},
            {type: "Added", description: "Auto-open popover for drug selection for better usability."},
            {type: "Changed", description: "Dose field now optional for topical medications."},
            {
                type: "Improved",
                description: "Medication cards now clearly distinguish between topical and standard medications."
            },
            {
                type: "Fixed",
                description: "Button disable logic to work with both topical and standard medication types."
            },
            {
                type: "Added",
                description: "Added feature to edit an medicine in the prescription form."
            },
            {
                type: "Added",
                description: "Add feature to add new patient and add him to queue."
            },
            {
                type: "Fixed",
                description: "Fixed preview of add drug form."
            },
            {
                type: "Modified",
                description: "Added separate add buttons to each fee type."
            }
        ],
    },
    {
        version: "1.0.0",
        date: "2025-04-26",
        updates: [
            {type: "Added", description: "Initial release of the platform."},
        ],
    },
]

export default function ChangelogPage() {
    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <h1 className="text-4xl font-bold text-primary mb-6">Changelog</h1>

            <div className="space-y-8">
                {changelog.map((release) => (
                    <Card key={release.version} className="bg-secondary text-secondary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                <span>Version {release.version}</span>
                                <span className="text-sm text-muted-foreground">{release.date}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {release.updates.map((update, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <Badge
                                        variant="outline"
                                        className="text-primary border-primary rounded-md text-xs"
                                    >
                                        {update.type}
                                    </Badge>
                                    <p className="text-sm">{update.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}