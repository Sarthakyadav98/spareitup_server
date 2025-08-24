/*
  Warnings:

  - You are about to alter the column `lat` on the `User` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(11,8)`.
  - You are about to alter the column `lng` on the `User` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,8)`.

*/
-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "lat" SET DATA TYPE DECIMAL(11,8),
ALTER COLUMN "lng" SET DATA TYPE DECIMAL(10,8);
