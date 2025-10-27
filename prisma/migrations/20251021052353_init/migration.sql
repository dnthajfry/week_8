/*
  Warnings:

  - You are about to drop the `cakes` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."cakes";

-- CreateTable
CREATE TABLE "Cake" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cake_pkey" PRIMARY KEY ("id")
);
