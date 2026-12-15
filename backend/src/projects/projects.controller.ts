import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import {
  ProjectsService,
  type DeleteProjectResult,
  type HideProjectResult,
  type RecentProjectItem,
} from './projects.service.js';

@Controller('api/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async listRecentProjects(
    @Query('search') search?: string,
  ): Promise<RecentProjectItem[]> {
    return this.projectsService.listRecentProjects(search);
  }

  @Patch(':projectId/hide')
  async hideFromRecent(
    @Param('projectId') projectId: string,
  ): Promise<HideProjectResult> {
    return this.projectsService.hideFromRecent(projectId);
  }

  @Delete(':projectId')
  async deleteProjectPermanently(
    @Param('projectId') projectId: string,
  ): Promise<DeleteProjectResult> {
    return this.projectsService.deleteProjectPermanently(projectId);
  }
}
