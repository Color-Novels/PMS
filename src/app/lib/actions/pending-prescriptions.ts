'use server'

import {prisma} from "@/app/lib/prisma";

export interface PendingPrescriptionFilters {
    searchQuery?: string;
    startDate?: Date;
    endDate?: Date;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getPendingPrescriptions(filters?: PendingPrescriptionFilters): Promise<any[]> {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const where: any = {
            status: "PENDING",
        };

        // Add search filter for patient name
        if (filters?.searchQuery) {
            where.patient = {
                name: {
                    contains: filters.searchQuery,
                    mode: "insensitive",
                },
            };
        }

        // Add date range filter
        if (filters?.startDate || filters?.endDate) {
            where.time = {};
            if (filters.startDate) {
                where.time.gte = filters.startDate;
            }
            if (filters.endDate) {
                where.time.lte = filters.endDate;
            }
        }

        return await prisma.prescription.findMany({
            where,
            include: {
                patient: {
                    select: {
                        id: true,
                        name: true,
                        telephone: true,
                        gender: true,
                        birthDate: true,
                    },
                },
                issues: {
                    select: {
                        id: true,
                    },
                },
                _count: {
                    select: {
                        issues: true,
                    },
                },
            },
            orderBy: {
                time: "desc",
            },
        });
    } catch (error) {
        console.error("Error fetching pending prescriptions:", error);
        throw new Error("Failed to fetch pending prescriptions");
    }
}

export async function getPendingPrescriptionsCount() {
    try {
        return await prisma.prescription.count({
            where: {
                status: "PENDING",
            },
        });
    } catch (error) {
        console.error("Error getting pending prescriptions count:", error);
        return 0;
    }
}
