-- CreateTable
CREATE TABLE "List" (
    "id" SERIAL NOT NULL,
    "titleId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "List_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Section" (
    "id" SERIAL NOT NULL,
    "sectionId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Section_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ListSections" (
    "listTitleId" TEXT NOT NULL,
    "sectionId" INTEGER NOT NULL,

    CONSTRAINT "_ListSections_pkey" PRIMARY KEY ("listTitleId","sectionId")
);

-- CreateIndex
CREATE UNIQUE INDEX "List_titleId_key" ON "List"("titleId");

-- CreateIndex
CREATE UNIQUE INDEX "Section_sectionId_key" ON "Section"("sectionId");

-- AddForeignKey
ALTER TABLE "_ListSections" ADD CONSTRAINT "_ListSections_listTitleId_fkey" FOREIGN KEY ("listTitleId") REFERENCES "List"("titleId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ListSections" ADD CONSTRAINT "_ListSections_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "Section"("sectionId") ON DELETE RESTRICT ON UPDATE CASCADE;
