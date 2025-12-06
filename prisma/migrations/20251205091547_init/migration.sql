/*
  Warnings:

  - You are about to drop the `List` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Section` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ListSections` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_ListSections" DROP CONSTRAINT "_ListSections_listId_fkey";

-- DropForeignKey
ALTER TABLE "_ListSections" DROP CONSTRAINT "_ListSections_sectionId_fkey";

-- DropTable
DROP TABLE "List";

-- DropTable
DROP TABLE "Section";

-- DropTable
DROP TABLE "_ListSections";
