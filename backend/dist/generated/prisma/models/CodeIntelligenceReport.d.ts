import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CodeIntelligenceReportModel = runtime.Types.Result.DefaultSelection<Prisma.$CodeIntelligenceReportPayload>;
export type AggregateCodeIntelligenceReport = {
    _count: CodeIntelligenceReportCountAggregateOutputType | null;
    _avg: CodeIntelligenceReportAvgAggregateOutputType | null;
    _sum: CodeIntelligenceReportSumAggregateOutputType | null;
    _min: CodeIntelligenceReportMinAggregateOutputType | null;
    _max: CodeIntelligenceReportMaxAggregateOutputType | null;
};
export type CodeIntelligenceReportAvgAggregateOutputType = {
    healthScore: number | null;
    totalIssues: number | null;
    highCount: number | null;
    mediumCount: number | null;
    lowCount: number | null;
};
export type CodeIntelligenceReportSumAggregateOutputType = {
    healthScore: number | null;
    totalIssues: number | null;
    highCount: number | null;
    mediumCount: number | null;
    lowCount: number | null;
};
export type CodeIntelligenceReportMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    healthScore: number | null;
    totalIssues: number | null;
    highCount: number | null;
    mediumCount: number | null;
    lowCount: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CodeIntelligenceReportMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    healthScore: number | null;
    totalIssues: number | null;
    highCount: number | null;
    mediumCount: number | null;
    lowCount: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CodeIntelligenceReportCountAggregateOutputType = {
    id: number;
    projectId: number;
    healthScore: number;
    totalIssues: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CodeIntelligenceReportAvgAggregateInputType = {
    healthScore?: true;
    totalIssues?: true;
    highCount?: true;
    mediumCount?: true;
    lowCount?: true;
};
export type CodeIntelligenceReportSumAggregateInputType = {
    healthScore?: true;
    totalIssues?: true;
    highCount?: true;
    mediumCount?: true;
    lowCount?: true;
};
export type CodeIntelligenceReportMinAggregateInputType = {
    id?: true;
    projectId?: true;
    healthScore?: true;
    totalIssues?: true;
    highCount?: true;
    mediumCount?: true;
    lowCount?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CodeIntelligenceReportMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    healthScore?: true;
    totalIssues?: true;
    highCount?: true;
    mediumCount?: true;
    lowCount?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CodeIntelligenceReportCountAggregateInputType = {
    id?: true;
    projectId?: true;
    healthScore?: true;
    totalIssues?: true;
    highCount?: true;
    mediumCount?: true;
    lowCount?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CodeIntelligenceReportAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceReportWhereInput;
    orderBy?: Prisma.CodeIntelligenceReportOrderByWithRelationInput | Prisma.CodeIntelligenceReportOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CodeIntelligenceReportCountAggregateInputType;
    _avg?: CodeIntelligenceReportAvgAggregateInputType;
    _sum?: CodeIntelligenceReportSumAggregateInputType;
    _min?: CodeIntelligenceReportMinAggregateInputType;
    _max?: CodeIntelligenceReportMaxAggregateInputType;
};
export type GetCodeIntelligenceReportAggregateType<T extends CodeIntelligenceReportAggregateArgs> = {
    [P in keyof T & keyof AggregateCodeIntelligenceReport]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCodeIntelligenceReport[P]> : Prisma.GetScalarType<T[P], AggregateCodeIntelligenceReport[P]>;
};
export type CodeIntelligenceReportGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceReportWhereInput;
    orderBy?: Prisma.CodeIntelligenceReportOrderByWithAggregationInput | Prisma.CodeIntelligenceReportOrderByWithAggregationInput[];
    by: Prisma.CodeIntelligenceReportScalarFieldEnum[] | Prisma.CodeIntelligenceReportScalarFieldEnum;
    having?: Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CodeIntelligenceReportCountAggregateInputType | true;
    _avg?: CodeIntelligenceReportAvgAggregateInputType;
    _sum?: CodeIntelligenceReportSumAggregateInputType;
    _min?: CodeIntelligenceReportMinAggregateInputType;
    _max?: CodeIntelligenceReportMaxAggregateInputType;
};
export type CodeIntelligenceReportGroupByOutputType = {
    id: string;
    projectId: string;
    healthScore: number;
    totalIssues: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    createdAt: Date;
    updatedAt: Date;
    _count: CodeIntelligenceReportCountAggregateOutputType | null;
    _avg: CodeIntelligenceReportAvgAggregateOutputType | null;
    _sum: CodeIntelligenceReportSumAggregateOutputType | null;
    _min: CodeIntelligenceReportMinAggregateOutputType | null;
    _max: CodeIntelligenceReportMaxAggregateOutputType | null;
};
export type GetCodeIntelligenceReportGroupByPayload<T extends CodeIntelligenceReportGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CodeIntelligenceReportGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CodeIntelligenceReportGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CodeIntelligenceReportGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CodeIntelligenceReportGroupByOutputType[P]>;
}>>;
export type CodeIntelligenceReportWhereInput = {
    AND?: Prisma.CodeIntelligenceReportWhereInput | Prisma.CodeIntelligenceReportWhereInput[];
    OR?: Prisma.CodeIntelligenceReportWhereInput[];
    NOT?: Prisma.CodeIntelligenceReportWhereInput | Prisma.CodeIntelligenceReportWhereInput[];
    id?: Prisma.StringFilter<"CodeIntelligenceReport"> | string;
    projectId?: Prisma.StringFilter<"CodeIntelligenceReport"> | string;
    healthScore?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    totalIssues?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    highCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    mediumCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    lowCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    createdAt?: Prisma.DateTimeFilter<"CodeIntelligenceReport"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CodeIntelligenceReport"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    findings?: Prisma.CodeIntelligenceFindingListRelationFilter;
};
export type CodeIntelligenceReportOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    findings?: Prisma.CodeIntelligenceFindingOrderByRelationAggregateInput;
};
export type CodeIntelligenceReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    projectId?: string;
    AND?: Prisma.CodeIntelligenceReportWhereInput | Prisma.CodeIntelligenceReportWhereInput[];
    OR?: Prisma.CodeIntelligenceReportWhereInput[];
    NOT?: Prisma.CodeIntelligenceReportWhereInput | Prisma.CodeIntelligenceReportWhereInput[];
    healthScore?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    totalIssues?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    highCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    mediumCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    lowCount?: Prisma.IntFilter<"CodeIntelligenceReport"> | number;
    createdAt?: Prisma.DateTimeFilter<"CodeIntelligenceReport"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CodeIntelligenceReport"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    findings?: Prisma.CodeIntelligenceFindingListRelationFilter;
}, "id" | "projectId">;
export type CodeIntelligenceReportOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CodeIntelligenceReportCountOrderByAggregateInput;
    _avg?: Prisma.CodeIntelligenceReportAvgOrderByAggregateInput;
    _max?: Prisma.CodeIntelligenceReportMaxOrderByAggregateInput;
    _min?: Prisma.CodeIntelligenceReportMinOrderByAggregateInput;
    _sum?: Prisma.CodeIntelligenceReportSumOrderByAggregateInput;
};
export type CodeIntelligenceReportScalarWhereWithAggregatesInput = {
    AND?: Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput | Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput[];
    OR?: Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput | Prisma.CodeIntelligenceReportScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceReport"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceReport"> | string;
    healthScore?: Prisma.IntWithAggregatesFilter<"CodeIntelligenceReport"> | number;
    totalIssues?: Prisma.IntWithAggregatesFilter<"CodeIntelligenceReport"> | number;
    highCount?: Prisma.IntWithAggregatesFilter<"CodeIntelligenceReport"> | number;
    mediumCount?: Prisma.IntWithAggregatesFilter<"CodeIntelligenceReport"> | number;
    lowCount?: Prisma.IntWithAggregatesFilter<"CodeIntelligenceReport"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CodeIntelligenceReport"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"CodeIntelligenceReport"> | Date | string;
};
export type CodeIntelligenceReportCreateInput = {
    id?: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutCodeIntelligenceInput;
    findings?: Prisma.CodeIntelligenceFindingCreateNestedManyWithoutReportInput;
};
export type CodeIntelligenceReportUncheckedCreateInput = {
    id?: string;
    projectId: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    findings?: Prisma.CodeIntelligenceFindingUncheckedCreateNestedManyWithoutReportInput;
};
export type CodeIntelligenceReportUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutCodeIntelligenceNestedInput;
    findings?: Prisma.CodeIntelligenceFindingUpdateManyWithoutReportNestedInput;
};
export type CodeIntelligenceReportUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    findings?: Prisma.CodeIntelligenceFindingUncheckedUpdateManyWithoutReportNestedInput;
};
export type CodeIntelligenceReportCreateManyInput = {
    id?: string;
    projectId: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CodeIntelligenceReportUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceReportUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceReportNullableScalarRelationFilter = {
    is?: Prisma.CodeIntelligenceReportWhereInput | null;
    isNot?: Prisma.CodeIntelligenceReportWhereInput | null;
};
export type CodeIntelligenceReportCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CodeIntelligenceReportAvgOrderByAggregateInput = {
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
};
export type CodeIntelligenceReportMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CodeIntelligenceReportMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CodeIntelligenceReportSumOrderByAggregateInput = {
    healthScore?: Prisma.SortOrder;
    totalIssues?: Prisma.SortOrder;
    highCount?: Prisma.SortOrder;
    mediumCount?: Prisma.SortOrder;
    lowCount?: Prisma.SortOrder;
};
export type CodeIntelligenceReportScalarRelationFilter = {
    is?: Prisma.CodeIntelligenceReportWhereInput;
    isNot?: Prisma.CodeIntelligenceReportWhereInput;
};
export type CodeIntelligenceReportCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutProjectInput;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutProjectInput;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.CodeIntelligenceReportUpsertWithoutProjectInput;
    disconnect?: Prisma.CodeIntelligenceReportWhereInput | boolean;
    delete?: Prisma.CodeIntelligenceReportWhereInput | boolean;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CodeIntelligenceReportUpdateToOneWithWhereWithoutProjectInput, Prisma.CodeIntelligenceReportUpdateWithoutProjectInput>, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutProjectInput>;
};
export type CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.CodeIntelligenceReportUpsertWithoutProjectInput;
    disconnect?: Prisma.CodeIntelligenceReportWhereInput | boolean;
    delete?: Prisma.CodeIntelligenceReportWhereInput | boolean;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CodeIntelligenceReportUpdateToOneWithWhereWithoutProjectInput, Prisma.CodeIntelligenceReportUpdateWithoutProjectInput>, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutProjectInput>;
};
export type CodeIntelligenceReportCreateNestedOneWithoutFindingsInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutFindingsInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutFindingsInput;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportUpdateOneRequiredWithoutFindingsNestedInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutFindingsInput>;
    connectOrCreate?: Prisma.CodeIntelligenceReportCreateOrConnectWithoutFindingsInput;
    upsert?: Prisma.CodeIntelligenceReportUpsertWithoutFindingsInput;
    connect?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CodeIntelligenceReportUpdateToOneWithWhereWithoutFindingsInput, Prisma.CodeIntelligenceReportUpdateWithoutFindingsInput>, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutFindingsInput>;
};
export type CodeIntelligenceReportCreateWithoutProjectInput = {
    id?: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    findings?: Prisma.CodeIntelligenceFindingCreateNestedManyWithoutReportInput;
};
export type CodeIntelligenceReportUncheckedCreateWithoutProjectInput = {
    id?: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    findings?: Prisma.CodeIntelligenceFindingUncheckedCreateNestedManyWithoutReportInput;
};
export type CodeIntelligenceReportCreateOrConnectWithoutProjectInput = {
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
};
export type CodeIntelligenceReportUpsertWithoutProjectInput = {
    update: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutProjectInput>;
    where?: Prisma.CodeIntelligenceReportWhereInput;
};
export type CodeIntelligenceReportUpdateToOneWithWhereWithoutProjectInput = {
    where?: Prisma.CodeIntelligenceReportWhereInput;
    data: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateWithoutProjectInput, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutProjectInput>;
};
export type CodeIntelligenceReportUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    findings?: Prisma.CodeIntelligenceFindingUpdateManyWithoutReportNestedInput;
};
export type CodeIntelligenceReportUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    findings?: Prisma.CodeIntelligenceFindingUncheckedUpdateManyWithoutReportNestedInput;
};
export type CodeIntelligenceReportCreateWithoutFindingsInput = {
    id?: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutCodeIntelligenceInput;
};
export type CodeIntelligenceReportUncheckedCreateWithoutFindingsInput = {
    id?: string;
    projectId: string;
    healthScore: number;
    totalIssues: number;
    highCount?: number;
    mediumCount?: number;
    lowCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CodeIntelligenceReportCreateOrConnectWithoutFindingsInput = {
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutFindingsInput>;
};
export type CodeIntelligenceReportUpsertWithoutFindingsInput = {
    update: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutFindingsInput>;
    create: Prisma.XOR<Prisma.CodeIntelligenceReportCreateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedCreateWithoutFindingsInput>;
    where?: Prisma.CodeIntelligenceReportWhereInput;
};
export type CodeIntelligenceReportUpdateToOneWithWhereWithoutFindingsInput = {
    where?: Prisma.CodeIntelligenceReportWhereInput;
    data: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateWithoutFindingsInput, Prisma.CodeIntelligenceReportUncheckedUpdateWithoutFindingsInput>;
};
export type CodeIntelligenceReportUpdateWithoutFindingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutCodeIntelligenceNestedInput;
};
export type CodeIntelligenceReportUncheckedUpdateWithoutFindingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    healthScore?: Prisma.IntFieldUpdateOperationsInput | number;
    totalIssues?: Prisma.IntFieldUpdateOperationsInput | number;
    highCount?: Prisma.IntFieldUpdateOperationsInput | number;
    mediumCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lowCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceReportCountOutputType = {
    findings: number;
};
export type CodeIntelligenceReportCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    findings?: boolean | CodeIntelligenceReportCountOutputTypeCountFindingsArgs;
};
export type CodeIntelligenceReportCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportCountOutputTypeSelect<ExtArgs> | null;
};
export type CodeIntelligenceReportCountOutputTypeCountFindingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceFindingWhereInput;
};
export type CodeIntelligenceReportSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    healthScore?: boolean;
    totalIssues?: boolean;
    highCount?: boolean;
    mediumCount?: boolean;
    lowCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    findings?: boolean | Prisma.CodeIntelligenceReport$findingsArgs<ExtArgs>;
    _count?: boolean | Prisma.CodeIntelligenceReportCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceReport"]>;
export type CodeIntelligenceReportSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    healthScore?: boolean;
    totalIssues?: boolean;
    highCount?: boolean;
    mediumCount?: boolean;
    lowCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceReport"]>;
export type CodeIntelligenceReportSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    healthScore?: boolean;
    totalIssues?: boolean;
    highCount?: boolean;
    mediumCount?: boolean;
    lowCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceReport"]>;
export type CodeIntelligenceReportSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    healthScore?: boolean;
    totalIssues?: boolean;
    highCount?: boolean;
    mediumCount?: boolean;
    lowCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CodeIntelligenceReportOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "healthScore" | "totalIssues" | "highCount" | "mediumCount" | "lowCount" | "createdAt" | "updatedAt", ExtArgs["result"]["codeIntelligenceReport"]>;
export type CodeIntelligenceReportInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    findings?: boolean | Prisma.CodeIntelligenceReport$findingsArgs<ExtArgs>;
    _count?: boolean | Prisma.CodeIntelligenceReportCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CodeIntelligenceReportIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type CodeIntelligenceReportIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $CodeIntelligenceReportPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CodeIntelligenceReport";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
        findings: Prisma.$CodeIntelligenceFindingPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        healthScore: number;
        totalIssues: number;
        highCount: number;
        mediumCount: number;
        lowCount: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["codeIntelligenceReport"]>;
    composites: {};
};
export type CodeIntelligenceReportGetPayload<S extends boolean | null | undefined | CodeIntelligenceReportDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload, S>;
export type CodeIntelligenceReportCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CodeIntelligenceReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CodeIntelligenceReportCountAggregateInputType | true;
};
export interface CodeIntelligenceReportDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CodeIntelligenceReport'];
        meta: {
            name: 'CodeIntelligenceReport';
        };
    };
    findUnique<T extends CodeIntelligenceReportFindUniqueArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CodeIntelligenceReportFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CodeIntelligenceReportFindFirstArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportFindFirstArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CodeIntelligenceReportFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CodeIntelligenceReportFindManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CodeIntelligenceReportCreateArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportCreateArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CodeIntelligenceReportCreateManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CodeIntelligenceReportCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CodeIntelligenceReportDeleteArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportDeleteArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CodeIntelligenceReportUpdateArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportUpdateArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CodeIntelligenceReportDeleteManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CodeIntelligenceReportUpdateManyArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CodeIntelligenceReportUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CodeIntelligenceReportUpsertArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceReportUpsertArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CodeIntelligenceReportCountArgs>(args?: Prisma.Subset<T, CodeIntelligenceReportCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CodeIntelligenceReportCountAggregateOutputType> : number>;
    aggregate<T extends CodeIntelligenceReportAggregateArgs>(args: Prisma.Subset<T, CodeIntelligenceReportAggregateArgs>): Prisma.PrismaPromise<GetCodeIntelligenceReportAggregateType<T>>;
    groupBy<T extends CodeIntelligenceReportGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CodeIntelligenceReportGroupByArgs['orderBy'];
    } : {
        orderBy?: CodeIntelligenceReportGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CodeIntelligenceReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCodeIntelligenceReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CodeIntelligenceReportFieldRefs;
}
export interface Prisma__CodeIntelligenceReportClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    findings<T extends Prisma.CodeIntelligenceReport$findingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CodeIntelligenceReport$findingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CodeIntelligenceReportFieldRefs {
    readonly id: Prisma.FieldRef<"CodeIntelligenceReport", 'String'>;
    readonly projectId: Prisma.FieldRef<"CodeIntelligenceReport", 'String'>;
    readonly healthScore: Prisma.FieldRef<"CodeIntelligenceReport", 'Int'>;
    readonly totalIssues: Prisma.FieldRef<"CodeIntelligenceReport", 'Int'>;
    readonly highCount: Prisma.FieldRef<"CodeIntelligenceReport", 'Int'>;
    readonly mediumCount: Prisma.FieldRef<"CodeIntelligenceReport", 'Int'>;
    readonly lowCount: Prisma.FieldRef<"CodeIntelligenceReport", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"CodeIntelligenceReport", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"CodeIntelligenceReport", 'DateTime'>;
}
export type CodeIntelligenceReportFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where?: Prisma.CodeIntelligenceReportWhereInput;
    orderBy?: Prisma.CodeIntelligenceReportOrderByWithRelationInput | Prisma.CodeIntelligenceReportOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CodeIntelligenceReportScalarFieldEnum | Prisma.CodeIntelligenceReportScalarFieldEnum[];
};
export type CodeIntelligenceReportFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where?: Prisma.CodeIntelligenceReportWhereInput;
    orderBy?: Prisma.CodeIntelligenceReportOrderByWithRelationInput | Prisma.CodeIntelligenceReportOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CodeIntelligenceReportScalarFieldEnum | Prisma.CodeIntelligenceReportScalarFieldEnum[];
};
export type CodeIntelligenceReportFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where?: Prisma.CodeIntelligenceReportWhereInput;
    orderBy?: Prisma.CodeIntelligenceReportOrderByWithRelationInput | Prisma.CodeIntelligenceReportOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceReportWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CodeIntelligenceReportScalarFieldEnum | Prisma.CodeIntelligenceReportScalarFieldEnum[];
};
export type CodeIntelligenceReportCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceReportCreateInput, Prisma.CodeIntelligenceReportUncheckedCreateInput>;
};
export type CodeIntelligenceReportCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CodeIntelligenceReportCreateManyInput | Prisma.CodeIntelligenceReportCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CodeIntelligenceReportCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    data: Prisma.CodeIntelligenceReportCreateManyInput | Prisma.CodeIntelligenceReportCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CodeIntelligenceReportIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CodeIntelligenceReportUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateInput, Prisma.CodeIntelligenceReportUncheckedUpdateInput>;
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateManyMutationInput, Prisma.CodeIntelligenceReportUncheckedUpdateManyInput>;
    where?: Prisma.CodeIntelligenceReportWhereInput;
    limit?: number;
};
export type CodeIntelligenceReportUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateManyMutationInput, Prisma.CodeIntelligenceReportUncheckedUpdateManyInput>;
    where?: Prisma.CodeIntelligenceReportWhereInput;
    limit?: number;
    include?: Prisma.CodeIntelligenceReportIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CodeIntelligenceReportUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.CodeIntelligenceReportCreateInput, Prisma.CodeIntelligenceReportUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CodeIntelligenceReportUpdateInput, Prisma.CodeIntelligenceReportUncheckedUpdateInput>;
};
export type CodeIntelligenceReportDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceReportWhereUniqueInput;
};
export type CodeIntelligenceReportDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceReportWhereInput;
    limit?: number;
};
export type CodeIntelligenceReport$findingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    orderBy?: Prisma.CodeIntelligenceFindingOrderByWithRelationInput | Prisma.CodeIntelligenceFindingOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CodeIntelligenceFindingScalarFieldEnum | Prisma.CodeIntelligenceFindingScalarFieldEnum[];
};
export type CodeIntelligenceReportDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
};
