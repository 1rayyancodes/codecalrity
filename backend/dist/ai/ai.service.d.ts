import { PrismaService } from '../database/prisma.service.js';
export interface AskHistoryMessage {
    role: 'user' | 'model';
    text: string;
}
export interface AskProjectResult {
    projectId: string;
    model: string;
    answer: string;
    referencedFiles: string[];
}
export interface PersistedChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    referencedFiles: string[];
    model: string | null;
    createdAt: string;
}
export declare class AiService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getProjectChatHistory(projectId: string): Promise<PersistedChatMessage[]>;
    clearProjectChatHistory(projectId: string): Promise<{
        projectId: string;
        cleared: boolean;
    }>;
    askAboutProject(projectId: string, question: string, history?: AskHistoryMessage[]): Promise<AskProjectResult>;
    private buildCodebaseContext;
}
