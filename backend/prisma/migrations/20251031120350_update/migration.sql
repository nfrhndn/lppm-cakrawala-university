/*
  Warnings:

  - Added the required column `userId` to the `Publikasi` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Publikasi" ADD COLUMN     "userId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Publikasi" ADD CONSTRAINT "Publikasi_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
