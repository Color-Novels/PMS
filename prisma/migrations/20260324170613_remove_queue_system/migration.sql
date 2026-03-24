/*
  Warnings:

  - You are about to drop the `Queue` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `QueueEntry` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "QueueEntry" DROP CONSTRAINT "QueueEntry_patientId_fkey";

-- DropForeignKey
ALTER TABLE "QueueEntry" DROP CONSTRAINT "QueueEntry_queueId_fkey";

-- DropTable
DROP TABLE "Queue";

-- DropTable
DROP TABLE "QueueEntry";

-- DropEnum
DROP TYPE "QueueStatus";

-- DropEnum
DROP TYPE "VisitStatus";
