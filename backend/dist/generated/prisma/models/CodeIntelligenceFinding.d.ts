import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CodeIntelligenceFindingModel = runtime.Types.Result.DefaultSelection<Prisma.$CodeIntelligenceFindingPayload>;
export type AggregateCodeIntelligenceFinding = {
    _count: CodeIntelligenceFindingCountAggregateOutputType | null;
    _avg: CodeIntelligenceFindingAvgAggregateOutputType | null;
    _sum: CodeIntelligenceFindingSumAggregateOutputType | null;
    _min: CodeIntelligenceFindingMinAggregateOutputType | null;
    _max: CodeIntelligenceFindingMaxAggregateOutputType | null;
};
export type CodeIntelligenceFindingAvgAggregateOutputType = {
    lineNumber: number | null;
};
export type CodeIntelligenceFindingSumAggregateOutputType = {
    lineNumber: number | null;
};
export type CodeIntelligenceFindingMinAggregateOutputType = {
    id: string | null;
    reportId: string | null;
    projectId: string | null;
    title: string | null;
    category: string | null;
    severity: string | null;
    filePath: string | null;
    lineNumber: number | null;
    explanation: string | null;
    impact: string | null;
    suggestion: string | null;
    createdAt: Date | null;
};
export type CodeIntelligenceFindingMaxAggregateOutputType = {
    id: string | null;
    reportId: string | null;
    projectId: string | null;
    title: string | null;
    category: string | null;
    severity: string | null;
    filePath: string | null;
    lineNumber: number | null;
    explanation: string | null;
    impact: string | null;
    suggestion: string | null;
    createdAt: Date | null;
};
export type CodeIntelligenceFindingCountAggregateOutputType = {
    id: number;
    reportId: number;
    projectId: number;
    title: number;
    category: number;
    severity: number;
    filePath: number;
    lineNumber: number;
    explanation: number;
    impact: number;
    suggestion: number;
    createdAt: number;
    _all: number;
};
export type CodeIntelligenceFindingAvgAggregateInputType = {
    lineNumber?: true;
};
export type CodeIntelligenceFindingSumAggregateInputType = {
    lineNumber?: true;
};
export type CodeIntelligenceFindingMinAggregateInputType = {
    id?: true;
    reportId?: true;
    projectId?: true;
    title?: true;
    category?: true;
    severity?: true;
    filePath?: true;
    lineNumber?: true;
    explanation?: true;
    impact?: true;
    suggestion?: true;
    createdAt?: true;
};
export type CodeIntelligenceFindingMaxAggregateInputType = {
    id?: true;
    reportId?: true;
    projectId?: true;
    title?: true;
    category?: true;
    severity?: true;
    filePath?: true;
    lineNumber?: true;
    explanation?: true;
    impact?: true;
    suggestion?: true;
    createdAt?: true;
};
export type CodeIntelligenceFindingCountAggregateInputType = {
    id?: true;
    reportId?: true;
    projectId?: true;
    title?: true;
    category?: true;
    severity?: true;
    filePath?: true;
    lineNumber?: true;
    explanation?: true;
    impact?: true;
    suggestion?: true;
    createdAt?: true;
    _all?: true;
};
export type CodeIntelligenceFindingAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    orderBy?: Prisma.CodeIntelligenceFindingOrderByWithRelationInput | Prisma.CodeIntelligenceFindingOrderByWithRelationInput[];
    cursor?: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CodeIntelligenceFindingCountAggregateInputType;
    _avg?: CodeIntelligenceFindingAvgAggregateInputType;
    _sum?: CodeIntelligenceFindingSumAggregateInputType;
    _min?: CodeIntelligenceFindingMinAggregateInputType;
    _max?: CodeIntelligenceFindingMaxAggregateInputType;
};
export type GetCodeIntelligenceFindingAggregateType<T extends CodeIntelligenceFindingAggregateArgs> = {
    [P in keyof T & keyof AggregateCodeIntelligenceFinding]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCodeIntelligenceFinding[P]> : Prisma.GetScalarType<T[P], AggregateCodeIntelligenceFinding[P]>;
};
export type CodeIntelligenceFindingGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    orderBy?: Prisma.CodeIntelligenceFindingOrderByWithAggregationInput | Prisma.CodeIntelligenceFindingOrderByWithAggregationInput[];
    by: Prisma.CodeIntelligenceFindingScalarFieldEnum[] | Prisma.CodeIntelligenceFindingScalarFieldEnum;
    having?: Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CodeIntelligenceFindingCountAggregateInputType | true;
    _avg?: CodeIntelligenceFindingAvgAggregateInputType;
    _sum?: CodeIntelligenceFindingSumAggregateInputType;
    _min?: CodeIntelligenceFindingMinAggregateInputType;
    _max?: CodeIntelligenceFindingMaxAggregateInputType;
};
export type CodeIntelligenceFindingGroupByOutputType = {
    id: string;
    reportId: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt: Date;
    _count: CodeIntelligenceFindingCountAggregateOutputType | null;
    _avg: CodeIntelligenceFindingAvgAggregateOutputType | null;
    _sum: CodeIntelligenceFindingSumAggregateOutputType | null;
    _min: CodeIntelligenceFindingMinAggregateOutputType | null;
    _max: CodeIntelligenceFindingMaxAggregateOutputType | null;
};
export type GetCodeIntelligenceFindingGroupByPayload<T extends CodeIntelligenceFindingGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CodeIntelligenceFindingGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CodeIntelligenceFindingGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CodeIntelligenceFindingGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CodeIntelligenceFindingGroupByOutputType[P]>;
}>>;
export type CodeIntelligenceFindingWhereInput = {
    AND?: Prisma.CodeIntelligenceFindingWhereInput | Prisma.CodeIntelligenceFindingWhereInput[];
    OR?: Prisma.CodeIntelligenceFindingWhereInput[];
    NOT?: Prisma.CodeIntelligenceFindingWhereInput | Prisma.CodeIntelligenceFindingWhereInput[];
    id?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    reportId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    projectId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    title?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    category?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    severity?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    filePath?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    lineNumber?: Prisma.IntNullableFilter<"CodeIntelligenceFinding"> | number | null;
    explanation?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    impact?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    suggestion?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    createdAt?: Prisma.DateTimeFilter<"CodeIntelligenceFinding"> | Date | string;
    report?: Prisma.XOR<Prisma.CodeIntelligenceReportScalarRelationFilter, Prisma.CodeIntelligenceReportWhereInput>;
};
export type CodeIntelligenceFindingOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    reportId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    explanation?: Prisma.SortOrder;
    impact?: Prisma.SortOrder;
    suggestion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    report?: Prisma.CodeIntelligenceReportOrderByWithRelationInput;
};
export type CodeIntelligenceFindingWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CodeIntelligenceFindingWhereInput | Prisma.CodeIntelligenceFindingWhereInput[];
    OR?: Prisma.CodeIntelligenceFindingWhereInput[];
    NOT?: Prisma.CodeIntelligenceFindingWhereInput | Prisma.CodeIntelligenceFindingWhereInput[];
    reportId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    projectId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    title?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    category?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    severity?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    filePath?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    lineNumber?: Prisma.IntNullableFilter<"CodeIntelligenceFinding"> | number | null;
    explanation?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    impact?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    suggestion?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    createdAt?: Prisma.DateTimeFilter<"CodeIntelligenceFinding"> | Date | string;
    report?: Prisma.XOR<Prisma.CodeIntelligenceReportScalarRelationFilter, Prisma.CodeIntelligenceReportWhereInput>;
}, "id">;
export type CodeIntelligenceFindingOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    reportId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    explanation?: Prisma.SortOrder;
    impact?: Prisma.SortOrder;
    suggestion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.CodeIntelligenceFindingCountOrderByAggregateInput;
    _avg?: Prisma.CodeIntelligenceFindingAvgOrderByAggregateInput;
    _max?: Prisma.CodeIntelligenceFindingMaxOrderByAggregateInput;
    _min?: Prisma.CodeIntelligenceFindingMinOrderByAggregateInput;
    _sum?: Prisma.CodeIntelligenceFindingSumOrderByAggregateInput;
};
export type CodeIntelligenceFindingScalarWhereWithAggregatesInput = {
    AND?: Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput | Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput[];
    OR?: Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput | Prisma.CodeIntelligenceFindingScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    reportId?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    title?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    category?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    severity?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    filePath?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    lineNumber?: Prisma.IntNullableWithAggregatesFilter<"CodeIntelligenceFinding"> | number | null;
    explanation?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    impact?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    suggestion?: Prisma.StringWithAggregatesFilter<"CodeIntelligenceFinding"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CodeIntelligenceFinding"> | Date | string;
};
export type CodeIntelligenceFindingCreateInput = {
    id?: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
    report: Prisma.CodeIntelligenceReportCreateNestedOneWithoutFindingsInput;
};
export type CodeIntelligenceFindingUncheckedCreateInput = {
    id?: string;
    reportId: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
};
export type CodeIntelligenceFindingUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    report?: Prisma.CodeIntelligenceReportUpdateOneRequiredWithoutFindingsNestedInput;
};
export type CodeIntelligenceFindingUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reportId?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingCreateManyInput = {
    id?: string;
    reportId: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
};
export type CodeIntelligenceFindingUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reportId?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingListRelationFilter = {
    every?: Prisma.CodeIntelligenceFindingWhereInput;
    some?: Prisma.CodeIntelligenceFindingWhereInput;
    none?: Prisma.CodeIntelligenceFindingWhereInput;
};
export type CodeIntelligenceFindingOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reportId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    explanation?: Prisma.SortOrder;
    impact?: Prisma.SortOrder;
    suggestion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingAvgOrderByAggregateInput = {
    lineNumber?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reportId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    explanation?: Prisma.SortOrder;
    impact?: Prisma.SortOrder;
    suggestion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reportId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    explanation?: Prisma.SortOrder;
    impact?: Prisma.SortOrder;
    suggestion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingSumOrderByAggregateInput = {
    lineNumber?: Prisma.SortOrder;
};
export type CodeIntelligenceFindingCreateNestedManyWithoutReportInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput> | Prisma.CodeIntelligenceFindingCreateWithoutReportInput[] | Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput[];
    connectOrCreate?: Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput | Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput[];
    createMany?: Prisma.CodeIntelligenceFindingCreateManyReportInputEnvelope;
    connect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
};
export type CodeIntelligenceFindingUncheckedCreateNestedManyWithoutReportInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput> | Prisma.CodeIntelligenceFindingCreateWithoutReportInput[] | Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput[];
    connectOrCreate?: Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput | Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput[];
    createMany?: Prisma.CodeIntelligenceFindingCreateManyReportInputEnvelope;
    connect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
};
export type CodeIntelligenceFindingUpdateManyWithoutReportNestedInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput> | Prisma.CodeIntelligenceFindingCreateWithoutReportInput[] | Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput[];
    connectOrCreate?: Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput | Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput[];
    upsert?: Prisma.CodeIntelligenceFindingUpsertWithWhereUniqueWithoutReportInput | Prisma.CodeIntelligenceFindingUpsertWithWhereUniqueWithoutReportInput[];
    createMany?: Prisma.CodeIntelligenceFindingCreateManyReportInputEnvelope;
    set?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    disconnect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    delete?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    connect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    update?: Prisma.CodeIntelligenceFindingUpdateWithWhereUniqueWithoutReportInput | Prisma.CodeIntelligenceFindingUpdateWithWhereUniqueWithoutReportInput[];
    updateMany?: Prisma.CodeIntelligenceFindingUpdateManyWithWhereWithoutReportInput | Prisma.CodeIntelligenceFindingUpdateManyWithWhereWithoutReportInput[];
    deleteMany?: Prisma.CodeIntelligenceFindingScalarWhereInput | Prisma.CodeIntelligenceFindingScalarWhereInput[];
};
export type CodeIntelligenceFindingUncheckedUpdateManyWithoutReportNestedInput = {
    create?: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput> | Prisma.CodeIntelligenceFindingCreateWithoutReportInput[] | Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput[];
    connectOrCreate?: Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput | Prisma.CodeIntelligenceFindingCreateOrConnectWithoutReportInput[];
    upsert?: Prisma.CodeIntelligenceFindingUpsertWithWhereUniqueWithoutReportInput | Prisma.CodeIntelligenceFindingUpsertWithWhereUniqueWithoutReportInput[];
    createMany?: Prisma.CodeIntelligenceFindingCreateManyReportInputEnvelope;
    set?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    disconnect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    delete?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    connect?: Prisma.CodeIntelligenceFindingWhereUniqueInput | Prisma.CodeIntelligenceFindingWhereUniqueInput[];
    update?: Prisma.CodeIntelligenceFindingUpdateWithWhereUniqueWithoutReportInput | Prisma.CodeIntelligenceFindingUpdateWithWhereUniqueWithoutReportInput[];
    updateMany?: Prisma.CodeIntelligenceFindingUpdateManyWithWhereWithoutReportInput | Prisma.CodeIntelligenceFindingUpdateManyWithWhereWithoutReportInput[];
    deleteMany?: Prisma.CodeIntelligenceFindingScalarWhereInput | Prisma.CodeIntelligenceFindingScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CodeIntelligenceFindingCreateWithoutReportInput = {
    id?: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
};
export type CodeIntelligenceFindingUncheckedCreateWithoutReportInput = {
    id?: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
};
export type CodeIntelligenceFindingCreateOrConnectWithoutReportInput = {
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    create: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput>;
};
export type CodeIntelligenceFindingCreateManyReportInputEnvelope = {
    data: Prisma.CodeIntelligenceFindingCreateManyReportInput | Prisma.CodeIntelligenceFindingCreateManyReportInput[];
    skipDuplicates?: boolean;
};
export type CodeIntelligenceFindingUpsertWithWhereUniqueWithoutReportInput = {
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    update: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedUpdateWithoutReportInput>;
    create: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedCreateWithoutReportInput>;
};
export type CodeIntelligenceFindingUpdateWithWhereUniqueWithoutReportInput = {
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateWithoutReportInput, Prisma.CodeIntelligenceFindingUncheckedUpdateWithoutReportInput>;
};
export type CodeIntelligenceFindingUpdateManyWithWhereWithoutReportInput = {
    where: Prisma.CodeIntelligenceFindingScalarWhereInput;
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateManyMutationInput, Prisma.CodeIntelligenceFindingUncheckedUpdateManyWithoutReportInput>;
};
export type CodeIntelligenceFindingScalarWhereInput = {
    AND?: Prisma.CodeIntelligenceFindingScalarWhereInput | Prisma.CodeIntelligenceFindingScalarWhereInput[];
    OR?: Prisma.CodeIntelligenceFindingScalarWhereInput[];
    NOT?: Prisma.CodeIntelligenceFindingScalarWhereInput | Prisma.CodeIntelligenceFindingScalarWhereInput[];
    id?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    reportId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    projectId?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    title?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    category?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    severity?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    filePath?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    lineNumber?: Prisma.IntNullableFilter<"CodeIntelligenceFinding"> | number | null;
    explanation?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    impact?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    suggestion?: Prisma.StringFilter<"CodeIntelligenceFinding"> | string;
    createdAt?: Prisma.DateTimeFilter<"CodeIntelligenceFinding"> | Date | string;
};
export type CodeIntelligenceFindingCreateManyReportInput = {
    id?: string;
    projectId: string;
    title: string;
    category: string;
    severity: string;
    filePath: string;
    lineNumber?: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
    createdAt?: Date | string;
};
export type CodeIntelligenceFindingUpdateWithoutReportInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingUncheckedUpdateWithoutReportInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingUncheckedUpdateManyWithoutReportInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    explanation?: Prisma.StringFieldUpdateOperationsInput | string;
    impact?: Prisma.StringFieldUpdateOperationsInput | string;
    suggestion?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CodeIntelligenceFindingSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reportId?: boolean;
    projectId?: boolean;
    title?: boolean;
    category?: boolean;
    severity?: boolean;
    filePath?: boolean;
    lineNumber?: boolean;
    explanation?: boolean;
    impact?: boolean;
    suggestion?: boolean;
    createdAt?: boolean;
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceFinding"]>;
export type CodeIntelligenceFindingSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reportId?: boolean;
    projectId?: boolean;
    title?: boolean;
    category?: boolean;
    severity?: boolean;
    filePath?: boolean;
    lineNumber?: boolean;
    explanation?: boolean;
    impact?: boolean;
    suggestion?: boolean;
    createdAt?: boolean;
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceFinding"]>;
export type CodeIntelligenceFindingSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reportId?: boolean;
    projectId?: boolean;
    title?: boolean;
    category?: boolean;
    severity?: boolean;
    filePath?: boolean;
    lineNumber?: boolean;
    explanation?: boolean;
    impact?: boolean;
    suggestion?: boolean;
    createdAt?: boolean;
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["codeIntelligenceFinding"]>;
export type CodeIntelligenceFindingSelectScalar = {
    id?: boolean;
    reportId?: boolean;
    projectId?: boolean;
    title?: boolean;
    category?: boolean;
    severity?: boolean;
    filePath?: boolean;
    lineNumber?: boolean;
    explanation?: boolean;
    impact?: boolean;
    suggestion?: boolean;
    createdAt?: boolean;
};
export type CodeIntelligenceFindingOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "reportId" | "projectId" | "title" | "category" | "severity" | "filePath" | "lineNumber" | "explanation" | "impact" | "suggestion" | "createdAt", ExtArgs["result"]["codeIntelligenceFinding"]>;
export type CodeIntelligenceFindingInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
};
export type CodeIntelligenceFindingIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
};
export type CodeIntelligenceFindingIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    report?: boolean | Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>;
};
export type $CodeIntelligenceFindingPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CodeIntelligenceFinding";
    objects: {
        report: Prisma.$CodeIntelligenceReportPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        reportId: string;
        projectId: string;
        title: string;
        category: string;
        severity: string;
        filePath: string;
        lineNumber: number | null;
        explanation: string;
        impact: string;
        suggestion: string;
        createdAt: Date;
    }, ExtArgs["result"]["codeIntelligenceFinding"]>;
    composites: {};
};
export type CodeIntelligenceFindingGetPayload<S extends boolean | null | undefined | CodeIntelligenceFindingDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload, S>;
export type CodeIntelligenceFindingCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CodeIntelligenceFindingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CodeIntelligenceFindingCountAggregateInputType | true;
};
export interface CodeIntelligenceFindingDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CodeIntelligenceFinding'];
        meta: {
            name: 'CodeIntelligenceFinding';
        };
    };
    findUnique<T extends CodeIntelligenceFindingFindUniqueArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CodeIntelligenceFindingFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CodeIntelligenceFindingFindFirstArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingFindFirstArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CodeIntelligenceFindingFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CodeIntelligenceFindingFindManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CodeIntelligenceFindingCreateArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingCreateArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CodeIntelligenceFindingCreateManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CodeIntelligenceFindingCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CodeIntelligenceFindingDeleteArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingDeleteArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CodeIntelligenceFindingUpdateArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingUpdateArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CodeIntelligenceFindingDeleteManyArgs>(args?: Prisma.SelectSubset<T, CodeIntelligenceFindingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CodeIntelligenceFindingUpdateManyArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CodeIntelligenceFindingUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CodeIntelligenceFindingUpsertArgs>(args: Prisma.SelectSubset<T, CodeIntelligenceFindingUpsertArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceFindingClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceFindingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CodeIntelligenceFindingCountArgs>(args?: Prisma.Subset<T, CodeIntelligenceFindingCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CodeIntelligenceFindingCountAggregateOutputType> : number>;
    aggregate<T extends CodeIntelligenceFindingAggregateArgs>(args: Prisma.Subset<T, CodeIntelligenceFindingAggregateArgs>): Prisma.PrismaPromise<GetCodeIntelligenceFindingAggregateType<T>>;
    groupBy<T extends CodeIntelligenceFindingGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CodeIntelligenceFindingGroupByArgs['orderBy'];
    } : {
        orderBy?: CodeIntelligenceFindingGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CodeIntelligenceFindingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCodeIntelligenceFindingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CodeIntelligenceFindingFieldRefs;
}
export interface Prisma__CodeIntelligenceFindingClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    report<T extends Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CodeIntelligenceReportDefaultArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CodeIntelligenceFindingFieldRefs {
    readonly id: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly reportId: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly projectId: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly title: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly category: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly severity: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly filePath: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly lineNumber: Prisma.FieldRef<"CodeIntelligenceFinding", 'Int'>;
    readonly explanation: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly impact: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly suggestion: Prisma.FieldRef<"CodeIntelligenceFinding", 'String'>;
    readonly createdAt: Prisma.FieldRef<"CodeIntelligenceFinding", 'DateTime'>;
}
export type CodeIntelligenceFindingFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
};
export type CodeIntelligenceFindingFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
};
export type CodeIntelligenceFindingFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CodeIntelligenceFindingFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CodeIntelligenceFindingFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CodeIntelligenceFindingCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateInput, Prisma.CodeIntelligenceFindingUncheckedCreateInput>;
};
export type CodeIntelligenceFindingCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CodeIntelligenceFindingCreateManyInput | Prisma.CodeIntelligenceFindingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CodeIntelligenceFindingCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    data: Prisma.CodeIntelligenceFindingCreateManyInput | Prisma.CodeIntelligenceFindingCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CodeIntelligenceFindingIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CodeIntelligenceFindingUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateInput, Prisma.CodeIntelligenceFindingUncheckedUpdateInput>;
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
};
export type CodeIntelligenceFindingUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateManyMutationInput, Prisma.CodeIntelligenceFindingUncheckedUpdateManyInput>;
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    limit?: number;
};
export type CodeIntelligenceFindingUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateManyMutationInput, Prisma.CodeIntelligenceFindingUncheckedUpdateManyInput>;
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    limit?: number;
    include?: Prisma.CodeIntelligenceFindingIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CodeIntelligenceFindingUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
    create: Prisma.XOR<Prisma.CodeIntelligenceFindingCreateInput, Prisma.CodeIntelligenceFindingUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CodeIntelligenceFindingUpdateInput, Prisma.CodeIntelligenceFindingUncheckedUpdateInput>;
};
export type CodeIntelligenceFindingDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
    where: Prisma.CodeIntelligenceFindingWhereUniqueInput;
};
export type CodeIntelligenceFindingDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CodeIntelligenceFindingWhereInput;
    limit?: number;
};
export type CodeIntelligenceFindingDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceFindingSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceFindingOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceFindingInclude<ExtArgs> | null;
};
