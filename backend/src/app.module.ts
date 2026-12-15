import { Module } from '@nestjs/common';
import { AiModule } from './ai/ai.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AnalysisModule } from './analysis/analysis.module.js';
import { PrismaModule } from './database/prisma.module.js';
import { CodeIntelligenceModule } from './intelligence/code-intelligence.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { ScannerModule } from './scanner/scanner.module.js';
import { UploadModule } from './upload/upload.module.js';

@Module({
  imports: [
    PrismaModule,
    UploadModule,
    ScannerModule,
    AnalysisModule,
    ProjectsModule,
    CodeIntelligenceModule,
    AiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
