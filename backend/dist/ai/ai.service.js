var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadGatewayException, BadRequestException, Injectable, NotFoundException, ServiceUnavailableException, } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { PrismaService } from '../database/prisma.service.js';
const MAX_CONTEXT_CHARS = 60_000;
const MAX_FILE_CHARS = 6_000;
const MAX_HISTORY_TURNS = 10;
let AiService = class AiService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProjectChatHistory(projectId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true },
        });
        if (!project) {
            throw new NotFoundException(`Project "${projectId}" was not found.`);
        }
        const rows = await this.prisma.projectChatMessage.findMany({
            where: { projectId },
            orderBy: { createdAt: 'asc' },
        });
        return rows.map((row) => ({
            id: row.id,
            role: row.role === 'model' ? 'model' : 'user',
            text: row.text,
            referencedFiles: row.referencedFiles,
            model: row.model,
            createdAt: row.createdAt.toISOString(),
        }));
    }
    async clearProjectChatHistory(projectId) {
        await this.prisma.projectChatMessage.deleteMany({
            where: { projectId },
        });
        return { projectId, cleared: true };
    }
    async askAboutProject(projectId, question, history = []) {
        const trimmedQuestion = question?.trim();
        if (!trimmedQuestion) {
            throw new BadRequestException('Question must not be empty.');
        }
        const apiKey = process.env.GEMINI_API_KEY?.trim();
        if (!apiKey) {
            throw new ServiceUnavailableException('GEMINI_API_KEY is not configured in backend/.env.');
        }
        const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            include: {
                analysis: true,
                codeIntelligence: {
                    include: {
                        findings: {
                            take: 15,
                            orderBy: { createdAt: 'desc' },
                        },
                    },
                },
                files: {
                    orderBy: { filePath: 'asc' },
                },
                dependencies: {
                    take: 120,
                    include: {
                        sourceFile: { select: { filePath: true } },
                        targetFile: { select: { filePath: true } },
                    },
                },
            },
        });
        if (!project) {
            throw new NotFoundException(`Project "${projectId}" was not found.`);
        }
        const { contextText, referencedFiles } = this.buildCodebaseContext(project, trimmedQuestion);
        const sanitizedHistory = (Array.isArray(history) ? history : [])
            .filter((item) => item &&
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0)
            .slice(-MAX_HISTORY_TURNS)
            .map((item) => ({
            role: item.role,
            parts: [{ text: item.text.trim() }],
        }));
        const currentPrompt = `${contextText}\n\n---\nUser Question:\n${trimmedQuestion}`;
        try {
            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
                model,
                config: {
                    systemInstruction: 'You are CodeClarity AI, an expert software engineer answering questions about an uploaded codebase. ' +
                        'Keep answers short, clear, and easy to scan (ideally 3–6 concise bullet points or a brief summary under ~120 words, unless the user explicitly asks for a detailed breakdown). ' +
                        'Use simple markdown: short headings (###), bullet points (-), **bold** key terms, and `inline code` for file paths and symbols. ' +
                        'Base your answers strictly on the provided codebase context and cite exact file paths. If something is missing from the context, say so briefly.',
                },
                contents: [
                    ...sanitizedHistory,
                    { role: 'user', parts: [{ text: currentPrompt }] },
                ],
            });
            const answer = response.text?.trim();
            if (!answer) {
                throw new BadGatewayException('Gemini returned an empty response.');
            }
            const now = Date.now();
            await this.prisma.$transaction([
                this.prisma.projectChatMessage.create({
                    data: {
                        projectId: project.id,
                        role: 'user',
                        text: trimmedQuestion,
                        referencedFiles: [],
                        createdAt: new Date(now),
                    },
                }),
                this.prisma.projectChatMessage.create({
                    data: {
                        projectId: project.id,
                        role: 'model',
                        text: answer,
                        referencedFiles,
                        model,
                        createdAt: new Date(now + 1),
                    },
                }),
            ]);
            return {
                projectId: project.id,
                model,
                answer,
                referencedFiles,
            };
        }
        catch (error) {
            if (error instanceof BadRequestException ||
                error instanceof ServiceUnavailableException ||
                error instanceof NotFoundException ||
                error instanceof BadGatewayException) {
                throw error;
            }
            const message = error instanceof Error ? error.message : 'Gemini API request failed.';
            throw new BadGatewayException(`Gemini API error: ${message}`);
        }
    }
    buildCodebaseContext(project, question) {
        const sections = [];
        sections.push([
            `Project: ${project.name}`,
            project.description ? `Description: ${project.description}` : null,
            `Total Stored Files: ${project.files.length}`,
            project.analysis
                ? `Analysis Summary: ${project.analysis.totalFiles} files, ${project.analysis.totalImports} imports, ${project.analysis.totalExports} exports`
                : null,
            project.codeIntelligence
                ? `Code Intelligence: Health ${project.codeIntelligence.healthScore}/100, ${project.codeIntelligence.totalIssues} issues`
                : null,
        ]
            .filter(Boolean)
            .join('\n'));
        const fileList = project.files.slice(0, 300).map((f) => f.filePath);
        sections.push(`File Tree (${fileList.length} shown):\n${fileList.join('\n')}`);
        const edges = project.dependencies
            .filter((d) => d.targetFile)
            .map((d) => `${d.sourceFile.filePath} -> ${d.targetFile.filePath}`);
        if (edges.length > 0) {
            sections.push(`Dependencies (sample):\n${edges.join('\n')}`);
        }
        if (project.codeIntelligence && project.codeIntelligence.findings.length > 0) {
            const findingsText = project.codeIntelligence.findings
                .map((f) => `- [${f.severity}] ${f.title} (${f.filePath}): ${f.explanation}`)
                .join('\n');
            sections.push(`Code Intelligence Findings:\n${findingsText}`);
        }
        const tokens = Array.from(new Set(question
            .toLowerCase()
            .split(/[^a-z0-9_./-]+/)
            .filter((t) => t.length >= 2)));
        const scoredFiles = project.files
            .filter((f) => f.content && f.content.trim().length > 0)
            .map((f) => {
            const lowerPath = f.filePath.toLowerCase();
            const lowerContent = f.content.toLowerCase();
            let score = 0;
            for (const token of tokens) {
                if (lowerPath.includes(token))
                    score += 10;
                if (lowerContent.includes(token))
                    score += 3;
            }
            if (/(^|\/)(package\.json|readme\.md|main\.|index\.|app\.|schema\.prisma)/i.test(f.filePath)) {
                score += 2;
            }
            return { file: f, score };
        })
            .sort((a, b) => b.score - a.score);
        let remainingBudget = MAX_CONTEXT_CHARS;
        const fileSnippets = [];
        const referencedFiles = [];
        for (const { file } of scoredFiles) {
            if (remainingBudget <= 0)
                break;
            const raw = file.content;
            const snippet = raw.length > MAX_FILE_CHARS
                ? `${raw.slice(0, MAX_FILE_CHARS)}\n... [truncated]`
                : raw;
            if (snippet.length > remainingBudget && fileSnippets.length > 0) {
                continue;
            }
            const block = `### File: ${file.filePath}\n\`\`\`${file.extension.replace('.', '')}\n${snippet}\n\`\`\``;
            fileSnippets.push(block);
            referencedFiles.push(file.filePath);
            remainingBudget -= block.length;
        }
        if (fileSnippets.length > 0) {
            sections.push(`Relevant File Contents:\n${fileSnippets.join('\n\n')}`);
        }
        return {
            contextText: sections.join('\n\n'),
            referencedFiles,
        };
    }
};
AiService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AiService);
export { AiService };
//# sourceMappingURL=ai.service.js.map