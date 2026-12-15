import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import {
  AiService,
  type AskHistoryMessage,
  type AskProjectResult,
  type PersistedChatMessage,
} from './ai.service.js';

interface AskProjectBody {
  question?: string;
  history?: AskHistoryMessage[];
}

@Controller('api/projects')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get(':projectId/ask/history')
  getProjectChatHistory(
    @Param('projectId') projectId: string,
  ): Promise<PersistedChatMessage[]> {
    return this.aiService.getProjectChatHistory(projectId);
  }

  @Delete(':projectId/ask/history')
  clearProjectChatHistory(
    @Param('projectId') projectId: string,
  ): Promise<{ projectId: string; cleared: boolean }> {
    return this.aiService.clearProjectChatHistory(projectId);
  }

  @Post(':projectId/ask')
  askAboutProject(
    @Param('projectId') projectId: string,
    @Body() body: AskProjectBody,
  ): Promise<AskProjectResult> {
    return this.aiService.askAboutProject(
      projectId,
      body?.question ?? '',
      body?.history ?? [],
    );
  }
}
