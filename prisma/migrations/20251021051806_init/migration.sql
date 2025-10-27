-- CreateTable
CREATE TABLE "cakes" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "harga" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "cakes_pkey" PRIMARY KEY ("id")
);
