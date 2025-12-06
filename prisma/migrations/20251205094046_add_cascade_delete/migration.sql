-- DropForeignKey
ALTER TABLE "ListSection" DROP CONSTRAINT "ListSection_listId_fkey";

-- AlterTable
ALTER TABLE "List" ALTER COLUMN "content" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "ListSection" ADD CONSTRAINT "ListSection_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE CASCADE ON UPDATE CASCADE;
