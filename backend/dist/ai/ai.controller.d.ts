import { AiService, type AskHistoryMessage, type AskProjectResult, type PersistedChatMessage } from './ai.service.js';
interface AskProjectBody {
    question?: string;
    history?: AskHistoryMessage[];
}
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    getProjectChatHistory(projectId: string): Promise<PersistedChatMessage[]>;
    clearProjectChatHistory(projectId: string): Promise<{
        projectId: string;
        cleared: boolean;
    }>;
    askAboutProject(projectId: string, body: AskProjectBody): Promise<AskProjectResult>;
}
export {};
