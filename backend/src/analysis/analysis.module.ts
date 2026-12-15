import { Module } from '@nestjs/common';
import { CodeIntelligenceModule } from '../intelligence/code-intelligence.module.js';
import { AnalysisController } from './analysis.controller.js';
import { AnalysisService } from './analysis.service.js';

@Module({
  imports: [CodeIntelligenceModule],
  controllers: [AnalysisController],
  providers: [AnalysisService],
})
export class AnalysisModule {}
