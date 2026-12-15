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
import { CodeIntelligenceService, } from './code-intelligence.service.js';
let CodeIntelligenceController = class CodeIntelligenceController {
    codeIntelligenceService;
    constructor(codeIntelligenceService) {
        this.codeIntelligenceService = codeIntelligenceService;
    }
    async getProjectIntelligence(projectId) {
        return this.codeIntelligenceService.getProjectIntelligence(projectId);
    }
    async runProjectIntelligence(projectId) {
        return this.codeIntelligenceService.analyzeProject(projectId);
    }
};
__decorate([
    Get(':projectId/intelligence'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CodeIntelligenceController.prototype, "getProjectIntelligence", null);
__decorate([
    Post(':projectId/intelligence'),
    __param(0, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CodeIntelligenceController.prototype, "runProjectIntelligence", null);
CodeIntelligenceController = __decorate([
    Controller('api/projects'),
    __metadata("design:paramtypes", [CodeIntelligenceService])
], CodeIntelligenceController);
export { CodeIntelligenceController };
//# sourceMappingURL=code-intelligence.controller.js.map