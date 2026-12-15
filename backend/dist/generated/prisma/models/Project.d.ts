import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProjectModel = runtime.Types.Result.DefaultSelection<Prisma.$ProjectPayload>;
export type AggregateProject = {
    _count: ProjectCountAggregateOutputType | null;
    _min: ProjectMinAggregateOutputType | null;
    _max: ProjectMaxAggregateOutputType | null;
};
export type ProjectMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    hiddenFromRecent: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProjectMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    hiddenFromRecent: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProjectCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    hiddenFromRecent: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ProjectMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    hiddenFromRecent?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProjectMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    hiddenFromRecent?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProjectCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    hiddenFromRecent?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProjectAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProjectCountAggregateInputType;
    _min?: ProjectMinAggregateInputType;
    _max?: ProjectMaxAggregateInputType;
};
export type GetProjectAggregateType<T extends ProjectAggregateArgs> = {
    [P in keyof T & keyof AggregateProject]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProject[P]> : Prisma.GetScalarType<T[P], AggregateProject[P]>;
};
export type ProjectGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithAggregationInput | Prisma.ProjectOrderByWithAggregationInput[];
    by: Prisma.ProjectScalarFieldEnum[] | Prisma.ProjectScalarFieldEnum;
    having?: Prisma.ProjectScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProjectCountAggregateInputType | true;
    _min?: ProjectMinAggregateInputType;
    _max?: ProjectMaxAggregateInputType;
};
export type ProjectGroupByOutputType = {
    id: string;
    name: string;
    description: string | null;
    hiddenFromRecent: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: ProjectCountAggregateOutputType | null;
    _min: ProjectMinAggregateOutputType | null;
    _max: ProjectMaxAggregateOutputType | null;
};
export type GetProjectGroupByPayload<T extends ProjectGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProjectGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProjectGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProjectGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProjectGroupByOutputType[P]>;
}>>;
export type ProjectWhereInput = {
    AND?: Prisma.ProjectWhereInput | Prisma.ProjectWhereInput[];
    OR?: Prisma.ProjectWhereInput[];
    NOT?: Prisma.ProjectWhereInput | Prisma.ProjectWhereInput[];
    id?: Prisma.StringFilter<"Project"> | string;
    name?: Prisma.StringFilter<"Project"> | string;
    description?: Prisma.StringNullableFilter<"Project"> | string | null;
    hiddenFromRecent?: Prisma.BoolFilter<"Project"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Project"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Project"> | Date | string;
    files?: Prisma.SourceFileListRelationFilter;
    dependencies?: Prisma.DependencyListRelationFilter;
    analysis?: Prisma.XOR<Prisma.AnalysisResultNullableScalarRelationFilter, Prisma.AnalysisResultWhereInput> | null;
    codeIntelligence?: Prisma.XOR<Prisma.CodeIntelligenceReportNullableScalarRelationFilter, Prisma.CodeIntelligenceReportWhereInput> | null;
    chatMessages?: Prisma.ProjectChatMessageListRelationFilter;
};
export type ProjectOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    hiddenFromRecent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    files?: Prisma.SourceFileOrderByRelationAggregateInput;
    dependencies?: Prisma.DependencyOrderByRelationAggregateInput;
    analysis?: Prisma.AnalysisResultOrderByWithRelationInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportOrderByWithRelationInput;
    chatMessages?: Prisma.ProjectChatMessageOrderByRelationAggregateInput;
};
export type ProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProjectWhereInput | Prisma.ProjectWhereInput[];
    OR?: Prisma.ProjectWhereInput[];
    NOT?: Prisma.ProjectWhereInput | Prisma.ProjectWhereInput[];
    name?: Prisma.StringFilter<"Project"> | string;
    description?: Prisma.StringNullableFilter<"Project"> | string | null;
    hiddenFromRecent?: Prisma.BoolFilter<"Project"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Project"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Project"> | Date | string;
    files?: Prisma.SourceFileListRelationFilter;
    dependencies?: Prisma.DependencyListRelationFilter;
    analysis?: Prisma.XOR<Prisma.AnalysisResultNullableScalarRelationFilter, Prisma.AnalysisResultWhereInput> | null;
    codeIntelligence?: Prisma.XOR<Prisma.CodeIntelligenceReportNullableScalarRelationFilter, Prisma.CodeIntelligenceReportWhereInput> | null;
    chatMessages?: Prisma.ProjectChatMessageListRelationFilter;
}, "id">;
export type ProjectOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    hiddenFromRecent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ProjectCountOrderByAggregateInput;
    _max?: Prisma.ProjectMaxOrderByAggregateInput;
    _min?: Prisma.ProjectMinOrderByAggregateInput;
};
export type ProjectScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProjectScalarWhereWithAggregatesInput | Prisma.ProjectScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProjectScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProjectScalarWhereWithAggregatesInput | Prisma.ProjectScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Project"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Project"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Project"> | string | null;
    hiddenFromRecent?: Prisma.BoolWithAggregatesFilter<"Project"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Project"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Project"> | Date | string;
};
export type ProjectCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageCreateNestedManyWithoutProjectInput;
};
export type ProjectUncheckedCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileUncheckedCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyUncheckedCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultUncheckedCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput;
};
export type ProjectUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUpdateManyWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUncheckedUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUncheckedUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput;
};
export type ProjectCreateManyInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    hiddenFromRecent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    hiddenFromRecent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    hiddenFromRecent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectScalarRelationFilter = {
    is?: Prisma.ProjectWhereInput;
    isNot?: Prisma.ProjectWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type ProjectCreateNestedOneWithoutFilesInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutFilesInput, Prisma.ProjectUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutFilesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateOneRequiredWithoutFilesNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutFilesInput, Prisma.ProjectUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutFilesInput;
    upsert?: Prisma.ProjectUpsertWithoutFilesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProjectUpdateToOneWithWhereWithoutFilesInput, Prisma.ProjectUpdateWithoutFilesInput>, Prisma.ProjectUncheckedUpdateWithoutFilesInput>;
};
export type ProjectCreateNestedOneWithoutDependenciesInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutDependenciesInput, Prisma.ProjectUncheckedCreateWithoutDependenciesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutDependenciesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateOneRequiredWithoutDependenciesNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutDependenciesInput, Prisma.ProjectUncheckedCreateWithoutDependenciesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutDependenciesInput;
    upsert?: Prisma.ProjectUpsertWithoutDependenciesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProjectUpdateToOneWithWhereWithoutDependenciesInput, Prisma.ProjectUpdateWithoutDependenciesInput>, Prisma.ProjectUncheckedUpdateWithoutDependenciesInput>;
};
export type ProjectCreateNestedOneWithoutAnalysisInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutAnalysisInput, Prisma.ProjectUncheckedCreateWithoutAnalysisInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutAnalysisInput;
    connect?: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateOneRequiredWithoutAnalysisNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutAnalysisInput, Prisma.ProjectUncheckedCreateWithoutAnalysisInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutAnalysisInput;
    upsert?: Prisma.ProjectUpsertWithoutAnalysisInput;
    connect?: Prisma.ProjectWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProjectUpdateToOneWithWhereWithoutAnalysisInput, Prisma.ProjectUpdateWithoutAnalysisInput>, Prisma.ProjectUncheckedUpdateWithoutAnalysisInput>;
};
export type ProjectCreateNestedOneWithoutCodeIntelligenceInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedCreateWithoutCodeIntelligenceInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutCodeIntelligenceInput;
    connect?: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateOneRequiredWithoutCodeIntelligenceNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedCreateWithoutCodeIntelligenceInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutCodeIntelligenceInput;
    upsert?: Prisma.ProjectUpsertWithoutCodeIntelligenceInput;
    connect?: Prisma.ProjectWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProjectUpdateToOneWithWhereWithoutCodeIntelligenceInput, Prisma.ProjectUpdateWithoutCodeIntelligenceInput>, Prisma.ProjectUncheckedUpdateWithoutCodeIntelligenceInput>;
};
export type ProjectCreateNestedOneWithoutChatMessagesInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutChatMessagesInput, Prisma.ProjectUncheckedCreateWithoutChatMessagesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutChatMessagesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateOneRequiredWithoutChatMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectCreateWithoutChatMessagesInput, Prisma.ProjectUncheckedCreateWithoutChatMessagesInput>;
    connectOrCreate?: Prisma.ProjectCreateOrConnectWithoutChatMessagesInput;
    upsert?: Prisma.ProjectUpsertWithoutChatMessagesInput;
    connect?: Prisma.ProjectWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProjectUpdateToOneWithWhereWithoutChatMessagesInput, Prisma.ProjectUpdateWithoutChatMessagesInput>, Prisma.ProjectUncheckedUpdateWithoutChatMessagesInput>;
};
export type ProjectCreateWithoutFilesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    dependencies?: Prisma.DependencyCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageCreateNestedManyWithoutProjectInput;
};
export type ProjectUncheckedCreateWithoutFilesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    dependencies?: Prisma.DependencyUncheckedCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultUncheckedCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput;
};
export type ProjectCreateOrConnectWithoutFilesInput = {
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutFilesInput, Prisma.ProjectUncheckedCreateWithoutFilesInput>;
};
export type ProjectUpsertWithoutFilesInput = {
    update: Prisma.XOR<Prisma.ProjectUpdateWithoutFilesInput, Prisma.ProjectUncheckedUpdateWithoutFilesInput>;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutFilesInput, Prisma.ProjectUncheckedCreateWithoutFilesInput>;
    where?: Prisma.ProjectWhereInput;
};
export type ProjectUpdateToOneWithWhereWithoutFilesInput = {
    where?: Prisma.ProjectWhereInput;
    data: Prisma.XOR<Prisma.ProjectUpdateWithoutFilesInput, Prisma.ProjectUncheckedUpdateWithoutFilesInput>;
};
export type ProjectUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dependencies?: Prisma.DependencyUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUpdateManyWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dependencies?: Prisma.DependencyUncheckedUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput;
};
export type ProjectCreateWithoutDependenciesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageCreateNestedManyWithoutProjectInput;
};
export type ProjectUncheckedCreateWithoutDependenciesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileUncheckedCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultUncheckedCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput;
};
export type ProjectCreateOrConnectWithoutDependenciesInput = {
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutDependenciesInput, Prisma.ProjectUncheckedCreateWithoutDependenciesInput>;
};
export type ProjectUpsertWithoutDependenciesInput = {
    update: Prisma.XOR<Prisma.ProjectUpdateWithoutDependenciesInput, Prisma.ProjectUncheckedUpdateWithoutDependenciesInput>;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutDependenciesInput, Prisma.ProjectUncheckedCreateWithoutDependenciesInput>;
    where?: Prisma.ProjectWhereInput;
};
export type ProjectUpdateToOneWithWhereWithoutDependenciesInput = {
    where?: Prisma.ProjectWhereInput;
    data: Prisma.XOR<Prisma.ProjectUpdateWithoutDependenciesInput, Prisma.ProjectUncheckedUpdateWithoutDependenciesInput>;
};
export type ProjectUpdateWithoutDependenciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUpdateManyWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateWithoutDependenciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUncheckedUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput;
};
export type ProjectCreateWithoutAnalysisInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyCreateNestedManyWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageCreateNestedManyWithoutProjectInput;
};
export type ProjectUncheckedCreateWithoutAnalysisInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileUncheckedCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyUncheckedCreateNestedManyWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput;
};
export type ProjectCreateOrConnectWithoutAnalysisInput = {
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutAnalysisInput, Prisma.ProjectUncheckedCreateWithoutAnalysisInput>;
};
export type ProjectUpsertWithoutAnalysisInput = {
    update: Prisma.XOR<Prisma.ProjectUpdateWithoutAnalysisInput, Prisma.ProjectUncheckedUpdateWithoutAnalysisInput>;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutAnalysisInput, Prisma.ProjectUncheckedCreateWithoutAnalysisInput>;
    where?: Prisma.ProjectWhereInput;
};
export type ProjectUpdateToOneWithWhereWithoutAnalysisInput = {
    where?: Prisma.ProjectWhereInput;
    data: Prisma.XOR<Prisma.ProjectUpdateWithoutAnalysisInput, Prisma.ProjectUncheckedUpdateWithoutAnalysisInput>;
};
export type ProjectUpdateWithoutAnalysisInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUpdateManyWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUpdateManyWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateWithoutAnalysisInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUncheckedUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUncheckedUpdateManyWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput;
};
export type ProjectCreateWithoutCodeIntelligenceInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageCreateNestedManyWithoutProjectInput;
};
export type ProjectUncheckedCreateWithoutCodeIntelligenceInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileUncheckedCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyUncheckedCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultUncheckedCreateNestedOneWithoutProjectInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput;
};
export type ProjectCreateOrConnectWithoutCodeIntelligenceInput = {
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedCreateWithoutCodeIntelligenceInput>;
};
export type ProjectUpsertWithoutCodeIntelligenceInput = {
    update: Prisma.XOR<Prisma.ProjectUpdateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedUpdateWithoutCodeIntelligenceInput>;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedCreateWithoutCodeIntelligenceInput>;
    where?: Prisma.ProjectWhereInput;
};
export type ProjectUpdateToOneWithWhereWithoutCodeIntelligenceInput = {
    where?: Prisma.ProjectWhereInput;
    data: Prisma.XOR<Prisma.ProjectUpdateWithoutCodeIntelligenceInput, Prisma.ProjectUncheckedUpdateWithoutCodeIntelligenceInput>;
};
export type ProjectUpdateWithoutCodeIntelligenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUpdateManyWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateWithoutCodeIntelligenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUncheckedUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUncheckedUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput;
    chatMessages?: Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput;
};
export type ProjectCreateWithoutChatMessagesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportCreateNestedOneWithoutProjectInput;
};
export type ProjectUncheckedCreateWithoutChatMessagesInput = {
    id?: string;
    name: string;
    description?: string | null;
    hiddenFromRecent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    files?: Prisma.SourceFileUncheckedCreateNestedManyWithoutProjectInput;
    dependencies?: Prisma.DependencyUncheckedCreateNestedManyWithoutProjectInput;
    analysis?: Prisma.AnalysisResultUncheckedCreateNestedOneWithoutProjectInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedCreateNestedOneWithoutProjectInput;
};
export type ProjectCreateOrConnectWithoutChatMessagesInput = {
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutChatMessagesInput, Prisma.ProjectUncheckedCreateWithoutChatMessagesInput>;
};
export type ProjectUpsertWithoutChatMessagesInput = {
    update: Prisma.XOR<Prisma.ProjectUpdateWithoutChatMessagesInput, Prisma.ProjectUncheckedUpdateWithoutChatMessagesInput>;
    create: Prisma.XOR<Prisma.ProjectCreateWithoutChatMessagesInput, Prisma.ProjectUncheckedCreateWithoutChatMessagesInput>;
    where?: Prisma.ProjectWhereInput;
};
export type ProjectUpdateToOneWithWhereWithoutChatMessagesInput = {
    where?: Prisma.ProjectWhereInput;
    data: Prisma.XOR<Prisma.ProjectUpdateWithoutChatMessagesInput, Prisma.ProjectUncheckedUpdateWithoutChatMessagesInput>;
};
export type ProjectUpdateWithoutChatMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUpdateOneWithoutProjectNestedInput;
};
export type ProjectUncheckedUpdateWithoutChatMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hiddenFromRecent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    files?: Prisma.SourceFileUncheckedUpdateManyWithoutProjectNestedInput;
    dependencies?: Prisma.DependencyUncheckedUpdateManyWithoutProjectNestedInput;
    analysis?: Prisma.AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput;
    codeIntelligence?: Prisma.CodeIntelligenceReportUncheckedUpdateOneWithoutProjectNestedInput;
};
export type ProjectCountOutputType = {
    files: number;
    dependencies: number;
    chatMessages: number;
};
export type ProjectCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    files?: boolean | ProjectCountOutputTypeCountFilesArgs;
    dependencies?: boolean | ProjectCountOutputTypeCountDependenciesArgs;
    chatMessages?: boolean | ProjectCountOutputTypeCountChatMessagesArgs;
};
export type ProjectCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectCountOutputTypeSelect<ExtArgs> | null;
};
export type ProjectCountOutputTypeCountFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SourceFileWhereInput;
};
export type ProjectCountOutputTypeCountDependenciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
};
export type ProjectCountOutputTypeCountChatMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectChatMessageWhereInput;
};
export type ProjectSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    hiddenFromRecent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    files?: boolean | Prisma.Project$filesArgs<ExtArgs>;
    dependencies?: boolean | Prisma.Project$dependenciesArgs<ExtArgs>;
    analysis?: boolean | Prisma.Project$analysisArgs<ExtArgs>;
    codeIntelligence?: boolean | Prisma.Project$codeIntelligenceArgs<ExtArgs>;
    chatMessages?: boolean | Prisma.Project$chatMessagesArgs<ExtArgs>;
    _count?: boolean | Prisma.ProjectCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["project"]>;
export type ProjectSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    hiddenFromRecent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["project"]>;
export type ProjectSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    hiddenFromRecent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["project"]>;
export type ProjectSelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    hiddenFromRecent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ProjectOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "hiddenFromRecent" | "createdAt" | "updatedAt", ExtArgs["result"]["project"]>;
export type ProjectInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    files?: boolean | Prisma.Project$filesArgs<ExtArgs>;
    dependencies?: boolean | Prisma.Project$dependenciesArgs<ExtArgs>;
    analysis?: boolean | Prisma.Project$analysisArgs<ExtArgs>;
    codeIntelligence?: boolean | Prisma.Project$codeIntelligenceArgs<ExtArgs>;
    chatMessages?: boolean | Prisma.Project$chatMessagesArgs<ExtArgs>;
    _count?: boolean | Prisma.ProjectCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ProjectIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ProjectIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ProjectPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Project";
    objects: {
        files: Prisma.$SourceFilePayload<ExtArgs>[];
        dependencies: Prisma.$DependencyPayload<ExtArgs>[];
        analysis: Prisma.$AnalysisResultPayload<ExtArgs> | null;
        codeIntelligence: Prisma.$CodeIntelligenceReportPayload<ExtArgs> | null;
        chatMessages: Prisma.$ProjectChatMessagePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        description: string | null;
        hiddenFromRecent: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["project"]>;
    composites: {};
};
export type ProjectGetPayload<S extends boolean | null | undefined | ProjectDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProjectPayload, S>;
export type ProjectCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProjectCountAggregateInputType | true;
};
export interface ProjectDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Project'];
        meta: {
            name: 'Project';
        };
    };
    findUnique<T extends ProjectFindUniqueArgs>(args: Prisma.SelectSubset<T, ProjectFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProjectFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProjectFindFirstArgs>(args?: Prisma.SelectSubset<T, ProjectFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProjectFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProjectFindManyArgs>(args?: Prisma.SelectSubset<T, ProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProjectCreateArgs>(args: Prisma.SelectSubset<T, ProjectCreateArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProjectCreateManyArgs>(args?: Prisma.SelectSubset<T, ProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProjectCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProjectDeleteArgs>(args: Prisma.SelectSubset<T, ProjectDeleteArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProjectUpdateArgs>(args: Prisma.SelectSubset<T, ProjectUpdateArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProjectDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProjectUpdateManyArgs>(args: Prisma.SelectSubset<T, ProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProjectUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProjectUpsertArgs>(args: Prisma.SelectSubset<T, ProjectUpsertArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProjectCountArgs>(args?: Prisma.Subset<T, ProjectCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProjectCountAggregateOutputType> : number>;
    aggregate<T extends ProjectAggregateArgs>(args: Prisma.Subset<T, ProjectAggregateArgs>): Prisma.PrismaPromise<GetProjectAggregateType<T>>;
    groupBy<T extends ProjectGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProjectGroupByArgs['orderBy'];
    } : {
        orderBy?: ProjectGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProjectFieldRefs;
}
export interface Prisma__ProjectClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    files<T extends Prisma.Project$filesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Project$filesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dependencies<T extends Prisma.Project$dependenciesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Project$dependenciesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    analysis<T extends Prisma.Project$analysisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Project$analysisArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    codeIntelligence<T extends Prisma.Project$codeIntelligenceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Project$codeIntelligenceArgs<ExtArgs>>): Prisma.Prisma__CodeIntelligenceReportClient<runtime.Types.Result.GetResult<Prisma.$CodeIntelligenceReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    chatMessages<T extends Prisma.Project$chatMessagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Project$chatMessagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProjectFieldRefs {
    readonly id: Prisma.FieldRef<"Project", 'String'>;
    readonly name: Prisma.FieldRef<"Project", 'String'>;
    readonly description: Prisma.FieldRef<"Project", 'String'>;
    readonly hiddenFromRecent: Prisma.FieldRef<"Project", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Project", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Project", 'DateTime'>;
}
export type ProjectFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where: Prisma.ProjectWhereUniqueInput;
};
export type ProjectFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where: Prisma.ProjectWhereUniqueInput;
};
export type ProjectFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectScalarFieldEnum | Prisma.ProjectScalarFieldEnum[];
};
export type ProjectFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectScalarFieldEnum | Prisma.ProjectScalarFieldEnum[];
};
export type ProjectFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectScalarFieldEnum | Prisma.ProjectScalarFieldEnum[];
};
export type ProjectCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectCreateInput, Prisma.ProjectUncheckedCreateInput>;
};
export type ProjectCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProjectCreateManyInput | Prisma.ProjectCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProjectCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    data: Prisma.ProjectCreateManyInput | Prisma.ProjectCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProjectUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectUpdateInput, Prisma.ProjectUncheckedUpdateInput>;
    where: Prisma.ProjectWhereUniqueInput;
};
export type ProjectUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProjectUpdateManyMutationInput, Prisma.ProjectUncheckedUpdateManyInput>;
    where?: Prisma.ProjectWhereInput;
    limit?: number;
};
export type ProjectUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectUpdateManyMutationInput, Prisma.ProjectUncheckedUpdateManyInput>;
    where?: Prisma.ProjectWhereInput;
    limit?: number;
};
export type ProjectUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where: Prisma.ProjectWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectCreateInput, Prisma.ProjectUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProjectUpdateInput, Prisma.ProjectUncheckedUpdateInput>;
};
export type ProjectDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where: Prisma.ProjectWhereUniqueInput;
};
export type ProjectDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
    limit?: number;
};
export type Project$filesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where?: Prisma.SourceFileWhereInput;
    orderBy?: Prisma.SourceFileOrderByWithRelationInput | Prisma.SourceFileOrderByWithRelationInput[];
    cursor?: Prisma.SourceFileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SourceFileScalarFieldEnum | Prisma.SourceFileScalarFieldEnum[];
};
export type Project$dependenciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    where?: Prisma.DependencyWhereInput;
    orderBy?: Prisma.DependencyOrderByWithRelationInput | Prisma.DependencyOrderByWithRelationInput[];
    cursor?: Prisma.DependencyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DependencyScalarFieldEnum | Prisma.DependencyScalarFieldEnum[];
};
export type Project$analysisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where?: Prisma.AnalysisResultWhereInput;
};
export type Project$codeIntelligenceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CodeIntelligenceReportSelect<ExtArgs> | null;
    omit?: Prisma.CodeIntelligenceReportOmit<ExtArgs> | null;
    include?: Prisma.CodeIntelligenceReportInclude<ExtArgs> | null;
    where?: Prisma.CodeIntelligenceReportWhereInput;
};
export type Project$chatMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    where?: Prisma.ProjectChatMessageWhereInput;
    orderBy?: Prisma.ProjectChatMessageOrderByWithRelationInput | Prisma.ProjectChatMessageOrderByWithRelationInput[];
    cursor?: Prisma.ProjectChatMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectChatMessageScalarFieldEnum | Prisma.ProjectChatMessageScalarFieldEnum[];
};
export type ProjectDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
};
