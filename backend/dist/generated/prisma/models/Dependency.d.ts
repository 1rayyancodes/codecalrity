import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DependencyModel = runtime.Types.Result.DefaultSelection<Prisma.$DependencyPayload>;
export type AggregateDependency = {
    _count: DependencyCountAggregateOutputType | null;
    _min: DependencyMinAggregateOutputType | null;
    _max: DependencyMaxAggregateOutputType | null;
};
export type DependencyMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    sourceFileId: string | null;
    targetFileId: string | null;
};
export type DependencyMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    sourceFileId: string | null;
    targetFileId: string | null;
};
export type DependencyCountAggregateOutputType = {
    id: number;
    projectId: number;
    sourceFileId: number;
    targetFileId: number;
    _all: number;
};
export type DependencyMinAggregateInputType = {
    id?: true;
    projectId?: true;
    sourceFileId?: true;
    targetFileId?: true;
};
export type DependencyMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    sourceFileId?: true;
    targetFileId?: true;
};
export type DependencyCountAggregateInputType = {
    id?: true;
    projectId?: true;
    sourceFileId?: true;
    targetFileId?: true;
    _all?: true;
};
export type DependencyAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
    orderBy?: Prisma.DependencyOrderByWithRelationInput | Prisma.DependencyOrderByWithRelationInput[];
    cursor?: Prisma.DependencyWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DependencyCountAggregateInputType;
    _min?: DependencyMinAggregateInputType;
    _max?: DependencyMaxAggregateInputType;
};
export type GetDependencyAggregateType<T extends DependencyAggregateArgs> = {
    [P in keyof T & keyof AggregateDependency]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDependency[P]> : Prisma.GetScalarType<T[P], AggregateDependency[P]>;
};
export type DependencyGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
    orderBy?: Prisma.DependencyOrderByWithAggregationInput | Prisma.DependencyOrderByWithAggregationInput[];
    by: Prisma.DependencyScalarFieldEnum[] | Prisma.DependencyScalarFieldEnum;
    having?: Prisma.DependencyScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DependencyCountAggregateInputType | true;
    _min?: DependencyMinAggregateInputType;
    _max?: DependencyMaxAggregateInputType;
};
export type DependencyGroupByOutputType = {
    id: string;
    projectId: string;
    sourceFileId: string;
    targetFileId: string | null;
    _count: DependencyCountAggregateOutputType | null;
    _min: DependencyMinAggregateOutputType | null;
    _max: DependencyMaxAggregateOutputType | null;
};
export type GetDependencyGroupByPayload<T extends DependencyGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DependencyGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DependencyGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DependencyGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DependencyGroupByOutputType[P]>;
}>>;
export type DependencyWhereInput = {
    AND?: Prisma.DependencyWhereInput | Prisma.DependencyWhereInput[];
    OR?: Prisma.DependencyWhereInput[];
    NOT?: Prisma.DependencyWhereInput | Prisma.DependencyWhereInput[];
    id?: Prisma.StringFilter<"Dependency"> | string;
    projectId?: Prisma.StringFilter<"Dependency"> | string;
    sourceFileId?: Prisma.StringFilter<"Dependency"> | string;
    targetFileId?: Prisma.StringNullableFilter<"Dependency"> | string | null;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    sourceFile?: Prisma.XOR<Prisma.SourceFileScalarRelationFilter, Prisma.SourceFileWhereInput>;
    targetFile?: Prisma.XOR<Prisma.SourceFileNullableScalarRelationFilter, Prisma.SourceFileWhereInput> | null;
};
export type DependencyOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    sourceFileId?: Prisma.SortOrder;
    targetFileId?: Prisma.SortOrderInput | Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    sourceFile?: Prisma.SourceFileOrderByWithRelationInput;
    targetFile?: Prisma.SourceFileOrderByWithRelationInput;
};
export type DependencyWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.DependencyWhereInput | Prisma.DependencyWhereInput[];
    OR?: Prisma.DependencyWhereInput[];
    NOT?: Prisma.DependencyWhereInput | Prisma.DependencyWhereInput[];
    projectId?: Prisma.StringFilter<"Dependency"> | string;
    sourceFileId?: Prisma.StringFilter<"Dependency"> | string;
    targetFileId?: Prisma.StringNullableFilter<"Dependency"> | string | null;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    sourceFile?: Prisma.XOR<Prisma.SourceFileScalarRelationFilter, Prisma.SourceFileWhereInput>;
    targetFile?: Prisma.XOR<Prisma.SourceFileNullableScalarRelationFilter, Prisma.SourceFileWhereInput> | null;
}, "id">;
export type DependencyOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    sourceFileId?: Prisma.SortOrder;
    targetFileId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DependencyCountOrderByAggregateInput;
    _max?: Prisma.DependencyMaxOrderByAggregateInput;
    _min?: Prisma.DependencyMinOrderByAggregateInput;
};
export type DependencyScalarWhereWithAggregatesInput = {
    AND?: Prisma.DependencyScalarWhereWithAggregatesInput | Prisma.DependencyScalarWhereWithAggregatesInput[];
    OR?: Prisma.DependencyScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DependencyScalarWhereWithAggregatesInput | Prisma.DependencyScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Dependency"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"Dependency"> | string;
    sourceFileId?: Prisma.StringWithAggregatesFilter<"Dependency"> | string;
    targetFileId?: Prisma.StringNullableWithAggregatesFilter<"Dependency"> | string | null;
};
export type DependencyCreateInput = {
    id?: string;
    project: Prisma.ProjectCreateNestedOneWithoutDependenciesInput;
    sourceFile: Prisma.SourceFileCreateNestedOneWithoutImportedByInput;
    targetFile?: Prisma.SourceFileCreateNestedOneWithoutImportsInput;
};
export type DependencyUncheckedCreateInput = {
    id?: string;
    projectId: string;
    sourceFileId: string;
    targetFileId?: string | null;
};
export type DependencyUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutDependenciesNestedInput;
    sourceFile?: Prisma.SourceFileUpdateOneRequiredWithoutImportedByNestedInput;
    targetFile?: Prisma.SourceFileUpdateOneWithoutImportsNestedInput;
};
export type DependencyUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencyCreateManyInput = {
    id?: string;
    projectId: string;
    sourceFileId: string;
    targetFileId?: string | null;
};
export type DependencyUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DependencyUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencyListRelationFilter = {
    every?: Prisma.DependencyWhereInput;
    some?: Prisma.DependencyWhereInput;
    none?: Prisma.DependencyWhereInput;
};
export type DependencyOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DependencyCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    sourceFileId?: Prisma.SortOrder;
    targetFileId?: Prisma.SortOrder;
};
export type DependencyMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    sourceFileId?: Prisma.SortOrder;
    targetFileId?: Prisma.SortOrder;
};
export type DependencyMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    sourceFileId?: Prisma.SortOrder;
    targetFileId?: Prisma.SortOrder;
};
export type DependencyCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput> | Prisma.DependencyCreateWithoutProjectInput[] | Prisma.DependencyUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutProjectInput | Prisma.DependencyCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.DependencyCreateManyProjectInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput> | Prisma.DependencyCreateWithoutProjectInput[] | Prisma.DependencyUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutProjectInput | Prisma.DependencyCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.DependencyCreateManyProjectInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput> | Prisma.DependencyCreateWithoutProjectInput[] | Prisma.DependencyUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutProjectInput | Prisma.DependencyCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutProjectInput | Prisma.DependencyUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.DependencyCreateManyProjectInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutProjectInput | Prisma.DependencyUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutProjectInput | Prisma.DependencyUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput> | Prisma.DependencyCreateWithoutProjectInput[] | Prisma.DependencyUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutProjectInput | Prisma.DependencyCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutProjectInput | Prisma.DependencyUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.DependencyCreateManyProjectInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutProjectInput | Prisma.DependencyUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutProjectInput | Prisma.DependencyUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyCreateNestedManyWithoutTargetFileInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput> | Prisma.DependencyCreateWithoutTargetFileInput[] | Prisma.DependencyUncheckedCreateWithoutTargetFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutTargetFileInput | Prisma.DependencyCreateOrConnectWithoutTargetFileInput[];
    createMany?: Prisma.DependencyCreateManyTargetFileInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyCreateNestedManyWithoutSourceFileInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput> | Prisma.DependencyCreateWithoutSourceFileInput[] | Prisma.DependencyUncheckedCreateWithoutSourceFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutSourceFileInput | Prisma.DependencyCreateOrConnectWithoutSourceFileInput[];
    createMany?: Prisma.DependencyCreateManySourceFileInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyUncheckedCreateNestedManyWithoutTargetFileInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput> | Prisma.DependencyCreateWithoutTargetFileInput[] | Prisma.DependencyUncheckedCreateWithoutTargetFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutTargetFileInput | Prisma.DependencyCreateOrConnectWithoutTargetFileInput[];
    createMany?: Prisma.DependencyCreateManyTargetFileInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyUncheckedCreateNestedManyWithoutSourceFileInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput> | Prisma.DependencyCreateWithoutSourceFileInput[] | Prisma.DependencyUncheckedCreateWithoutSourceFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutSourceFileInput | Prisma.DependencyCreateOrConnectWithoutSourceFileInput[];
    createMany?: Prisma.DependencyCreateManySourceFileInputEnvelope;
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
};
export type DependencyUpdateManyWithoutTargetFileNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput> | Prisma.DependencyCreateWithoutTargetFileInput[] | Prisma.DependencyUncheckedCreateWithoutTargetFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutTargetFileInput | Prisma.DependencyCreateOrConnectWithoutTargetFileInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutTargetFileInput | Prisma.DependencyUpsertWithWhereUniqueWithoutTargetFileInput[];
    createMany?: Prisma.DependencyCreateManyTargetFileInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutTargetFileInput | Prisma.DependencyUpdateWithWhereUniqueWithoutTargetFileInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutTargetFileInput | Prisma.DependencyUpdateManyWithWhereWithoutTargetFileInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyUpdateManyWithoutSourceFileNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput> | Prisma.DependencyCreateWithoutSourceFileInput[] | Prisma.DependencyUncheckedCreateWithoutSourceFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutSourceFileInput | Prisma.DependencyCreateOrConnectWithoutSourceFileInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutSourceFileInput | Prisma.DependencyUpsertWithWhereUniqueWithoutSourceFileInput[];
    createMany?: Prisma.DependencyCreateManySourceFileInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutSourceFileInput | Prisma.DependencyUpdateWithWhereUniqueWithoutSourceFileInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutSourceFileInput | Prisma.DependencyUpdateManyWithWhereWithoutSourceFileInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyUncheckedUpdateManyWithoutTargetFileNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput> | Prisma.DependencyCreateWithoutTargetFileInput[] | Prisma.DependencyUncheckedCreateWithoutTargetFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutTargetFileInput | Prisma.DependencyCreateOrConnectWithoutTargetFileInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutTargetFileInput | Prisma.DependencyUpsertWithWhereUniqueWithoutTargetFileInput[];
    createMany?: Prisma.DependencyCreateManyTargetFileInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutTargetFileInput | Prisma.DependencyUpdateWithWhereUniqueWithoutTargetFileInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutTargetFileInput | Prisma.DependencyUpdateManyWithWhereWithoutTargetFileInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyUncheckedUpdateManyWithoutSourceFileNestedInput = {
    create?: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput> | Prisma.DependencyCreateWithoutSourceFileInput[] | Prisma.DependencyUncheckedCreateWithoutSourceFileInput[];
    connectOrCreate?: Prisma.DependencyCreateOrConnectWithoutSourceFileInput | Prisma.DependencyCreateOrConnectWithoutSourceFileInput[];
    upsert?: Prisma.DependencyUpsertWithWhereUniqueWithoutSourceFileInput | Prisma.DependencyUpsertWithWhereUniqueWithoutSourceFileInput[];
    createMany?: Prisma.DependencyCreateManySourceFileInputEnvelope;
    set?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    disconnect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    delete?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    connect?: Prisma.DependencyWhereUniqueInput | Prisma.DependencyWhereUniqueInput[];
    update?: Prisma.DependencyUpdateWithWhereUniqueWithoutSourceFileInput | Prisma.DependencyUpdateWithWhereUniqueWithoutSourceFileInput[];
    updateMany?: Prisma.DependencyUpdateManyWithWhereWithoutSourceFileInput | Prisma.DependencyUpdateManyWithWhereWithoutSourceFileInput[];
    deleteMany?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
};
export type DependencyCreateWithoutProjectInput = {
    id?: string;
    sourceFile: Prisma.SourceFileCreateNestedOneWithoutImportedByInput;
    targetFile?: Prisma.SourceFileCreateNestedOneWithoutImportsInput;
};
export type DependencyUncheckedCreateWithoutProjectInput = {
    id?: string;
    sourceFileId: string;
    targetFileId?: string | null;
};
export type DependencyCreateOrConnectWithoutProjectInput = {
    where: Prisma.DependencyWhereUniqueInput;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput>;
};
export type DependencyCreateManyProjectInputEnvelope = {
    data: Prisma.DependencyCreateManyProjectInput | Prisma.DependencyCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type DependencyUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.DependencyWhereUniqueInput;
    update: Prisma.XOR<Prisma.DependencyUpdateWithoutProjectInput, Prisma.DependencyUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutProjectInput, Prisma.DependencyUncheckedCreateWithoutProjectInput>;
};
export type DependencyUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.DependencyWhereUniqueInput;
    data: Prisma.XOR<Prisma.DependencyUpdateWithoutProjectInput, Prisma.DependencyUncheckedUpdateWithoutProjectInput>;
};
export type DependencyUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.DependencyScalarWhereInput;
    data: Prisma.XOR<Prisma.DependencyUpdateManyMutationInput, Prisma.DependencyUncheckedUpdateManyWithoutProjectInput>;
};
export type DependencyScalarWhereInput = {
    AND?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
    OR?: Prisma.DependencyScalarWhereInput[];
    NOT?: Prisma.DependencyScalarWhereInput | Prisma.DependencyScalarWhereInput[];
    id?: Prisma.StringFilter<"Dependency"> | string;
    projectId?: Prisma.StringFilter<"Dependency"> | string;
    sourceFileId?: Prisma.StringFilter<"Dependency"> | string;
    targetFileId?: Prisma.StringNullableFilter<"Dependency"> | string | null;
};
export type DependencyCreateWithoutTargetFileInput = {
    id?: string;
    project: Prisma.ProjectCreateNestedOneWithoutDependenciesInput;
    sourceFile: Prisma.SourceFileCreateNestedOneWithoutImportedByInput;
};
export type DependencyUncheckedCreateWithoutTargetFileInput = {
    id?: string;
    projectId: string;
    sourceFileId: string;
};
export type DependencyCreateOrConnectWithoutTargetFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput>;
};
export type DependencyCreateManyTargetFileInputEnvelope = {
    data: Prisma.DependencyCreateManyTargetFileInput | Prisma.DependencyCreateManyTargetFileInput[];
    skipDuplicates?: boolean;
};
export type DependencyCreateWithoutSourceFileInput = {
    id?: string;
    project: Prisma.ProjectCreateNestedOneWithoutDependenciesInput;
    targetFile?: Prisma.SourceFileCreateNestedOneWithoutImportsInput;
};
export type DependencyUncheckedCreateWithoutSourceFileInput = {
    id?: string;
    projectId: string;
    targetFileId?: string | null;
};
export type DependencyCreateOrConnectWithoutSourceFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput>;
};
export type DependencyCreateManySourceFileInputEnvelope = {
    data: Prisma.DependencyCreateManySourceFileInput | Prisma.DependencyCreateManySourceFileInput[];
    skipDuplicates?: boolean;
};
export type DependencyUpsertWithWhereUniqueWithoutTargetFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    update: Prisma.XOR<Prisma.DependencyUpdateWithoutTargetFileInput, Prisma.DependencyUncheckedUpdateWithoutTargetFileInput>;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutTargetFileInput, Prisma.DependencyUncheckedCreateWithoutTargetFileInput>;
};
export type DependencyUpdateWithWhereUniqueWithoutTargetFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    data: Prisma.XOR<Prisma.DependencyUpdateWithoutTargetFileInput, Prisma.DependencyUncheckedUpdateWithoutTargetFileInput>;
};
export type DependencyUpdateManyWithWhereWithoutTargetFileInput = {
    where: Prisma.DependencyScalarWhereInput;
    data: Prisma.XOR<Prisma.DependencyUpdateManyMutationInput, Prisma.DependencyUncheckedUpdateManyWithoutTargetFileInput>;
};
export type DependencyUpsertWithWhereUniqueWithoutSourceFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    update: Prisma.XOR<Prisma.DependencyUpdateWithoutSourceFileInput, Prisma.DependencyUncheckedUpdateWithoutSourceFileInput>;
    create: Prisma.XOR<Prisma.DependencyCreateWithoutSourceFileInput, Prisma.DependencyUncheckedCreateWithoutSourceFileInput>;
};
export type DependencyUpdateWithWhereUniqueWithoutSourceFileInput = {
    where: Prisma.DependencyWhereUniqueInput;
    data: Prisma.XOR<Prisma.DependencyUpdateWithoutSourceFileInput, Prisma.DependencyUncheckedUpdateWithoutSourceFileInput>;
};
export type DependencyUpdateManyWithWhereWithoutSourceFileInput = {
    where: Prisma.DependencyScalarWhereInput;
    data: Prisma.XOR<Prisma.DependencyUpdateManyMutationInput, Prisma.DependencyUncheckedUpdateManyWithoutSourceFileInput>;
};
export type DependencyCreateManyProjectInput = {
    id?: string;
    sourceFileId: string;
    targetFileId?: string | null;
};
export type DependencyUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFile?: Prisma.SourceFileUpdateOneRequiredWithoutImportedByNestedInput;
    targetFile?: Prisma.SourceFileUpdateOneWithoutImportsNestedInput;
};
export type DependencyUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencyUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencyCreateManyTargetFileInput = {
    id?: string;
    projectId: string;
    sourceFileId: string;
};
export type DependencyCreateManySourceFileInput = {
    id?: string;
    projectId: string;
    targetFileId?: string | null;
};
export type DependencyUpdateWithoutTargetFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutDependenciesNestedInput;
    sourceFile?: Prisma.SourceFileUpdateOneRequiredWithoutImportedByNestedInput;
};
export type DependencyUncheckedUpdateWithoutTargetFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DependencyUncheckedUpdateManyWithoutTargetFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceFileId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DependencyUpdateWithoutSourceFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutDependenciesNestedInput;
    targetFile?: Prisma.SourceFileUpdateOneWithoutImportsNestedInput;
};
export type DependencyUncheckedUpdateWithoutSourceFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencyUncheckedUpdateManyWithoutSourceFileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    targetFileId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DependencySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    sourceFileId?: boolean;
    targetFileId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
}, ExtArgs["result"]["dependency"]>;
export type DependencySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    sourceFileId?: boolean;
    targetFileId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
}, ExtArgs["result"]["dependency"]>;
export type DependencySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    sourceFileId?: boolean;
    targetFileId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
}, ExtArgs["result"]["dependency"]>;
export type DependencySelectScalar = {
    id?: boolean;
    projectId?: boolean;
    sourceFileId?: boolean;
    targetFileId?: boolean;
};
export type DependencyOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "sourceFileId" | "targetFileId", ExtArgs["result"]["dependency"]>;
export type DependencyInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
};
export type DependencyIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
};
export type DependencyIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    sourceFile?: boolean | Prisma.SourceFileDefaultArgs<ExtArgs>;
    targetFile?: boolean | Prisma.Dependency$targetFileArgs<ExtArgs>;
};
export type $DependencyPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Dependency";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
        sourceFile: Prisma.$SourceFilePayload<ExtArgs>;
        targetFile: Prisma.$SourceFilePayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        sourceFileId: string;
        targetFileId: string | null;
    }, ExtArgs["result"]["dependency"]>;
    composites: {};
};
export type DependencyGetPayload<S extends boolean | null | undefined | DependencyDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DependencyPayload, S>;
export type DependencyCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DependencyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DependencyCountAggregateInputType | true;
};
export interface DependencyDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Dependency'];
        meta: {
            name: 'Dependency';
        };
    };
    findUnique<T extends DependencyFindUniqueArgs>(args: Prisma.SelectSubset<T, DependencyFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DependencyFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DependencyFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DependencyFindFirstArgs>(args?: Prisma.SelectSubset<T, DependencyFindFirstArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DependencyFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DependencyFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DependencyFindManyArgs>(args?: Prisma.SelectSubset<T, DependencyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DependencyCreateArgs>(args: Prisma.SelectSubset<T, DependencyCreateArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DependencyCreateManyArgs>(args?: Prisma.SelectSubset<T, DependencyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DependencyCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DependencyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DependencyDeleteArgs>(args: Prisma.SelectSubset<T, DependencyDeleteArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DependencyUpdateArgs>(args: Prisma.SelectSubset<T, DependencyUpdateArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DependencyDeleteManyArgs>(args?: Prisma.SelectSubset<T, DependencyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DependencyUpdateManyArgs>(args: Prisma.SelectSubset<T, DependencyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DependencyUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DependencyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DependencyUpsertArgs>(args: Prisma.SelectSubset<T, DependencyUpsertArgs<ExtArgs>>): Prisma.Prisma__DependencyClient<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DependencyCountArgs>(args?: Prisma.Subset<T, DependencyCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DependencyCountAggregateOutputType> : number>;
    aggregate<T extends DependencyAggregateArgs>(args: Prisma.Subset<T, DependencyAggregateArgs>): Prisma.PrismaPromise<GetDependencyAggregateType<T>>;
    groupBy<T extends DependencyGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DependencyGroupByArgs['orderBy'];
    } : {
        orderBy?: DependencyGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DependencyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDependencyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DependencyFieldRefs;
}
export interface Prisma__DependencyClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    sourceFile<T extends Prisma.SourceFileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SourceFileDefaultArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    targetFile<T extends Prisma.Dependency$targetFileArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Dependency$targetFileArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DependencyFieldRefs {
    readonly id: Prisma.FieldRef<"Dependency", 'String'>;
    readonly projectId: Prisma.FieldRef<"Dependency", 'String'>;
    readonly sourceFileId: Prisma.FieldRef<"Dependency", 'String'>;
    readonly targetFileId: Prisma.FieldRef<"Dependency", 'String'>;
}
export type DependencyFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    where: Prisma.DependencyWhereUniqueInput;
};
export type DependencyFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    where: Prisma.DependencyWhereUniqueInput;
};
export type DependencyFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DependencyFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DependencyFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DependencyCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DependencyCreateInput, Prisma.DependencyUncheckedCreateInput>;
};
export type DependencyCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DependencyCreateManyInput | Prisma.DependencyCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DependencyCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    data: Prisma.DependencyCreateManyInput | Prisma.DependencyCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DependencyIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DependencyUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DependencyUpdateInput, Prisma.DependencyUncheckedUpdateInput>;
    where: Prisma.DependencyWhereUniqueInput;
};
export type DependencyUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DependencyUpdateManyMutationInput, Prisma.DependencyUncheckedUpdateManyInput>;
    where?: Prisma.DependencyWhereInput;
    limit?: number;
};
export type DependencyUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DependencyUpdateManyMutationInput, Prisma.DependencyUncheckedUpdateManyInput>;
    where?: Prisma.DependencyWhereInput;
    limit?: number;
    include?: Prisma.DependencyIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DependencyUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    where: Prisma.DependencyWhereUniqueInput;
    create: Prisma.XOR<Prisma.DependencyCreateInput, Prisma.DependencyUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DependencyUpdateInput, Prisma.DependencyUncheckedUpdateInput>;
};
export type DependencyDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
    where: Prisma.DependencyWhereUniqueInput;
};
export type DependencyDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
    limit?: number;
};
export type Dependency$targetFileArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where?: Prisma.SourceFileWhereInput;
};
export type DependencyDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DependencySelect<ExtArgs> | null;
    omit?: Prisma.DependencyOmit<ExtArgs> | null;
    include?: Prisma.DependencyInclude<ExtArgs> | null;
};
