import { ProjectsService, type DeleteProjectResult, type HideProjectResult, type RecentProjectItem } from './projects.service.js';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    listRecentProjects(search?: string): Promise<RecentProjectItem[]>;
    hideFromRecent(projectId: string): Promise<HideProjectResult>;
    deleteProjectPermanently(projectId: string): Promise<DeleteProjectResult>;
}
