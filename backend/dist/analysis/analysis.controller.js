var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Param, Post } from '@nestjs/common';
import { AnalysisService, } from './analysis.service.js';
let AnalysisController = class AnalysisController {
    analysisService;
    constructor(analysisService) {
        this.analysisService = analysisService;
    }
    async analyzeProject(projectId) {
        return this.analysisService.analyzeProject(projectId);
    }
    async getProjectGraph(projectId) {
        return this.analysisService.getProjectGraph(projectId);
    }
    async getProjectArchitecture(projectId) {
        return this.analysisService.getProjectArchitecture(projectId);
    }
    async getCircularDependencies(projectId) {
        return this.analysisService.getCircularDependencies(projectId);
    }
    async getChangeImpact(projectId, fileId) {
        return this.analysisService.getChangeImpact(projectId, fileId);
    }
    async getProjectStatistics(projectId) {
        return this.analysisService.getProjectStatistics(projectId);
    }
};
__decorate([
    Post(':projectId/analyze'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "analyzeProject", null);
__decorate([
    Get(':projectId/graph'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "getProjectGraph", null);
__decorate([
    Get(':projectId/architecture'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "getProjectArchitecture", null);
__decorate([
    Get(':projectId/circular-dependencies'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "getCircularDependencies", null);
__decorate([
    Get(':projectId/impact/:fileId'),
    __param(0, Param('projectId')),
    __param(1, Param('fileId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "getChangeImpact", null);
__decorate([
    Get(':projectId/statistics'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnalysisController.prototype, "getProjectStatistics", null);
AnalysisController = __decorate([
    Controller('api/projects'),
    __metadata("design:paramtypes", [AnalysisService])
], AnalysisController);
export { AnalysisController };
//# sourceMappingURL=analysis.controller.js.map