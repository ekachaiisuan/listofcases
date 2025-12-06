/*
  Warnings:

  - Made the column `fullname` on table `Author` required. This step will fail if there are existing NULL values in that column.
  - Made the column `authorId` on table `List` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "List" DROP CONSTRAINT "List_authorId_fkey";

-- AlterTable
ALTER TABLE "Author" ALTER COLUMN "fullname" SET NOT NULL;

-- AlterTable
ALTER TABLE "List" ALTER COLUMN "authorId" SET NOT NULL,
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AddForeignKey
ALTER TABLE "List" ADD CONSTRAINT "List_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("authorId") ON DELETE RESTRICT ON UPDATE CASCADE;
