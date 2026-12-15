import { AppService } from './app.service.js';
import { PrismaService } from './database/prisma.service.js';
export declare class AppController {
    private readonly appService;
    private readonly prisma;
    constructor(appService: AppService, prisma: PrismaService);
    getHello(): string;
    getHealth(): {
        status: string;
        message: string;
    };
    testDatabase(): Promise<{
        ok: boolean;
        message: string;
    }>;
}
