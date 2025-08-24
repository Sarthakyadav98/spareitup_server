-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('CUSTOMER', 'MECHANIC', 'COMPANY', 'STORE_OWNER', 'ADMIN', 'GUEST');

-- CreateEnum
CREATE TYPE "public"."VerificationStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "phone" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL,
    "location" TEXT,
    "address" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "verificationStatus" "public"."VerificationStatus" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
