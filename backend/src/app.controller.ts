import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PrismaService } from './database/prisma.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/health')
  getHealth(): { status: string; message: string } {
    return {
      status: 'ok',
      message: 'CodeClarity backend connected',
    };
  }

  // Temporary endpoint to verify Prisma + PostgreSQL connectivity
  @Get('database-test')
  async testDatabase(): Promise<{ ok: boolean; message: string }> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { ok: true, message: 'PostgreSQL connection succeeded' };
    } catch {
      return { ok: false, message: 'PostgreSQL connection failed' };
    }
  }
}
