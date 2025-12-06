-- DropForeignKey
ALTER TABLE "List" DROP CONSTRAINT "List_authorId_fkey";

-- AlterTable
ALTER TABLE "Author" ALTER COLUMN "authorId" SET DATA TYPE TEXT,
ALTER COLUMN "fullname" DROP NOT NULL;

-- AlterTable
ALTER TABLE "List" ALTER COLUMN "authorId" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "List" ADD CONSTRAINT "List_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("authorId") ON DELETE SET NULL ON UPDATE CASCADE;
