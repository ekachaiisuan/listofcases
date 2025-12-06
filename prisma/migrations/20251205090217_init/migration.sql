/*
  Warnings:

  - The primary key for the `_ListSections` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `listTitleId` on the `_ListSections` table. All the data in the column will be lost.
  - Added the required column `listId` to the `_ListSections` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_ListSections" DROP CONSTRAINT "_ListSections_listTitleId_fkey";

-- AlterTable
ALTER TABLE "_ListSections" DROP CONSTRAINT "_ListSections_pkey",
DROP COLUMN "listTitleId",
ADD COLUMN     "listId" INTEGER NOT NULL,
ADD CONSTRAINT "_ListSections_pkey" PRIMARY KEY ("listId", "sectionId");

-- AddForeignKey
ALTER TABLE "_ListSections" ADD CONSTRAINT "_ListSections_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
