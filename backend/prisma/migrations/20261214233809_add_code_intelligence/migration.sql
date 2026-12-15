-- CreateTable
CREATE TABLE "CodeIntelligenceReport" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "healthScore" INTEGER NOT NULL,
    "totalIssues" INTEGER NOT NULL,
    "highCount" INTEGER NOT NULL DEFAULT 0,
    "mediumCount" INTEGER NOT NULL DEFAULT 0,
    "lowCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CodeIntelligenceReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CodeIntelligenceFinding" (
    "id" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "lineNumber" INTEGER,
    "explanation" TEXT NOT NULL,
    "impact" TEXT NOT NULL,
    "suggestion" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CodeIntelligenceFinding_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CodeIntelligenceReport_projectId_key" ON "CodeIntelligenceReport"("projectId");

-- CreateIndex
CREATE INDEX "CodeIntelligenceFinding_projectId_idx" ON "CodeIntelligenceFinding"("projectId");

-- CreateIndex
CREATE INDEX "CodeIntelligenceFinding_reportId_idx" ON "CodeIntelligenceFinding"("reportId");

-- AddForeignKey
ALTER TABLE "CodeIntelligenceReport" ADD CONSTRAINT "CodeIntelligenceReport_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CodeIntelligenceFinding" ADD CONSTRAINT "CodeIntelligenceFinding_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CodeIntelligenceReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
