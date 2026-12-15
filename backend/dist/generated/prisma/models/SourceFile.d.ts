import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SourceFileModel = runtime.Types.Result.DefaultSelection<Prisma.$SourceFilePayload>;
export type AggregateSourceFile = {
    _count: SourceFileCountAggregateOutputType | null;
    _min: SourceFileMinAggregateOutputType | null;
    _max: SourceFileMaxAggregateOutputType | null;
};
export type SourceFileMinAggregateOutputType = {
    id: string | null;
    filePath: string | null;
    extension: string | null;
    content: string | null;
    projectId: string | null;
};
export type SourceFileMaxAggregateOutputType = {
    id: string | null;
    filePath: string | null;
    extension: string | null;
    content: string | null;
    projectId: string | null;
};
export type SourceFileCountAggregateOutputType = {
    id: number;
    filePath: number;
    extension: number;
    content: number;
    projectId: number;
    _all: number;
};
export type SourceFileMinAggregateInputType = {
    id?: true;
    filePath?: true;
    extension?: true;
    content?: true;
    projectId?: true;
};
export type SourceFileMaxAggregateInputType = {
    id?: true;
    filePath?: true;
    extension?: true;
    content?: true;
    projectId?: true;
};
export type SourceFileCountAggregateInputType = {
    id?: true;
    filePath?: true;
    extension?: true;
    content?: true;
    projectId?: true;
    _all?: true;
};
export type SourceFileAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SourceFileWhereInput;
    orderBy?: Prisma.SourceFileOrderByWithRelationInput | Prisma.SourceFileOrderByWithRelationInput[];
    cursor?: Prisma.SourceFileWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SourceFileCountAggregateInputType;
    _min?: SourceFileMinAggregateInputType;
    _max?: SourceFileMaxAggregateInputType;
};
export type GetSourceFileAggregateType<T extends SourceFileAggregateArgs> = {
    [P in keyof T & keyof AggregateSourceFile]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSourceFile[P]> : Prisma.GetScalarType<T[P], AggregateSourceFile[P]>;
};
export type SourceFileGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SourceFileWhereInput;
    orderBy?: Prisma.SourceFileOrderByWithAggregationInput | Prisma.SourceFileOrderByWithAggregationInput[];
    by: Prisma.SourceFileScalarFieldEnum[] | Prisma.SourceFileScalarFieldEnum;
    having?: Prisma.SourceFileScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SourceFileCountAggregateInputType | true;
    _min?: SourceFileMinAggregateInputType;
    _max?: SourceFileMaxAggregateInputType;
};
export type SourceFileGroupByOutputType = {
    id: string;
    filePath: string;
    extension: string;
    content: string | null;
    projectId: string;
    _count: SourceFileCountAggregateOutputType | null;
    _min: SourceFileMinAggregateOutputType | null;
    _max: SourceFileMaxAggregateOutputType | null;
};
export type GetSourceFileGroupByPayload<T extends SourceFileGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SourceFileGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SourceFileGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SourceFileGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SourceFileGroupByOutputType[P]>;
}>>;
export type SourceFileWhereInput = {
    AND?: Prisma.SourceFileWhereInput | Prisma.SourceFileWhereInput[];
    OR?: Prisma.SourceFileWhereInput[];
    NOT?: Prisma.SourceFileWhereInput | Prisma.SourceFileWhereInput[];
    id?: Prisma.StringFilter<"SourceFile"> | string;
    filePath?: Prisma.StringFilter<"SourceFile"> | string;
    extension?: Prisma.StringFilter<"SourceFile"> | string;
    content?: Prisma.StringNullableFilter<"SourceFile"> | string | null;
    projectId?: Prisma.StringFilter<"SourceFile"> | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    imports?: Prisma.DependencyListRelationFilter;
    importedBy?: Prisma.DependencyListRelationFilter;
};
export type SourceFileOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    extension?: Prisma.SortOrder;
    content?: Prisma.SortOrderInput | Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    imports?: Prisma.DependencyOrderByRelationAggregateInput;
    importedBy?: Prisma.DependencyOrderByRelationAggregateInput;
};
export type SourceFileWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    projectId_filePath?: Prisma.SourceFileProjectIdFilePathCompoundUniqueInput;
    AND?: Prisma.SourceFileWhereInput | Prisma.SourceFileWhereInput[];
    OR?: Prisma.SourceFileWhereInput[];
    NOT?: Prisma.SourceFileWhereInput | Prisma.SourceFileWhereInput[];
    filePath?: Prisma.StringFilter<"SourceFile"> | string;
    extension?: Prisma.StringFilter<"SourceFile"> | string;
    content?: Prisma.StringNullableFilter<"SourceFile"> | string | null;
    projectId?: Prisma.StringFilter<"SourceFile"> | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    imports?: Prisma.DependencyListRelationFilter;
    importedBy?: Prisma.DependencyListRelationFilter;
}, "id" | "projectId_filePath">;
export type SourceFileOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    extension?: Prisma.SortOrder;
    content?: Prisma.SortOrderInput | Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    _count?: Prisma.SourceFileCountOrderByAggregateInput;
    _max?: Prisma.SourceFileMaxOrderByAggregateInput;
    _min?: Prisma.SourceFileMinOrderByAggregateInput;
};
export type SourceFileScalarWhereWithAggregatesInput = {
    AND?: Prisma.SourceFileScalarWhereWithAggregatesInput | Prisma.SourceFileScalarWhereWithAggregatesInput[];
    OR?: Prisma.SourceFileScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SourceFileScalarWhereWithAggregatesInput | Prisma.SourceFileScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SourceFile"> | string;
    filePath?: Prisma.StringWithAggregatesFilter<"SourceFile"> | string;
    extension?: Prisma.StringWithAggregatesFilter<"SourceFile"> | string;
    content?: Prisma.StringNullableWithAggregatesFilter<"SourceFile"> | string | null;
    projectId?: Prisma.StringWithAggregatesFilter<"SourceFile"> | string;
};
export type SourceFileCreateInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    project: Prisma.ProjectCreateNestedOneWithoutFilesInput;
    imports?: Prisma.DependencyCreateNestedManyWithoutTargetFileInput;
    importedBy?: Prisma.DependencyCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileUncheckedCreateInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    projectId: string;
    imports?: Prisma.DependencyUncheckedCreateNestedManyWithoutTargetFileInput;
    importedBy?: Prisma.DependencyUncheckedCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    project?: Prisma.ProjectUpdateOneRequiredWithoutFilesNestedInput;
    imports?: Prisma.DependencyUpdateManyWithoutTargetFileNestedInput;
    importedBy?: Prisma.DependencyUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    imports?: Prisma.DependencyUncheckedUpdateManyWithoutTargetFileNestedInput;
    importedBy?: Prisma.DependencyUncheckedUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileCreateManyInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    projectId: string;
};
export type SourceFileUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SourceFileUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SourceFileListRelationFilter = {
    every?: Prisma.SourceFileWhereInput;
    some?: Prisma.SourceFileWhereInput;
    none?: Prisma.SourceFileWhereInput;
};
export type SourceFileOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SourceFileProjectIdFilePathCompoundUniqueInput = {
    projectId: string;
    filePath: string;
};
export type SourceFileCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    extension?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
};
export type SourceFileMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    extension?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
};
export type SourceFileMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    extension?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
};
export type SourceFileScalarRelationFilter = {
    is?: Prisma.SourceFileWhereInput;
    isNot?: Prisma.SourceFileWhereInput;
};
export type SourceFileNullableScalarRelationFilter = {
    is?: Prisma.SourceFileWhereInput | null;
    isNot?: Prisma.SourceFileWhereInput | null;
};
export type SourceFileCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput> | Prisma.SourceFileCreateWithoutProjectInput[] | Prisma.SourceFileUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutProjectInput | Prisma.SourceFileCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.SourceFileCreateManyProjectInputEnvelope;
    connect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
};
export type SourceFileUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput> | Prisma.SourceFileCreateWithoutProjectInput[] | Prisma.SourceFileUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutProjectInput | Prisma.SourceFileCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.SourceFileCreateManyProjectInputEnvelope;
    connect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
};
export type SourceFileUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput> | Prisma.SourceFileCreateWithoutProjectInput[] | Prisma.SourceFileUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutProjectInput | Prisma.SourceFileCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.SourceFileUpsertWithWhereUniqueWithoutProjectInput | Prisma.SourceFileUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.SourceFileCreateManyProjectInputEnvelope;
    set?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    disconnect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    delete?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    connect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    update?: Prisma.SourceFileUpdateWithWhereUniqueWithoutProjectInput | Prisma.SourceFileUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.SourceFileUpdateManyWithWhereWithoutProjectInput | Prisma.SourceFileUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.SourceFileScalarWhereInput | Prisma.SourceFileScalarWhereInput[];
};
export type SourceFileUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput> | Prisma.SourceFileCreateWithoutProjectInput[] | Prisma.SourceFileUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutProjectInput | Prisma.SourceFileCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.SourceFileUpsertWithWhereUniqueWithoutProjectInput | Prisma.SourceFileUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.SourceFileCreateManyProjectInputEnvelope;
    set?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    disconnect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    delete?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    connect?: Prisma.SourceFileWhereUniqueInput | Prisma.SourceFileWhereUniqueInput[];
    update?: Prisma.SourceFileUpdateWithWhereUniqueWithoutProjectInput | Prisma.SourceFileUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.SourceFileUpdateManyWithWhereWithoutProjectInput | Prisma.SourceFileUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.SourceFileScalarWhereInput | Prisma.SourceFileScalarWhereInput[];
};
export type SourceFileCreateNestedOneWithoutImportedByInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutImportedByInput, Prisma.SourceFileUncheckedCreateWithoutImportedByInput>;
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutImportedByInput;
    connect?: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileCreateNestedOneWithoutImportsInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutImportsInput, Prisma.SourceFileUncheckedCreateWithoutImportsInput>;
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutImportsInput;
    connect?: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileUpdateOneRequiredWithoutImportedByNestedInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutImportedByInput, Prisma.SourceFileUncheckedCreateWithoutImportedByInput>;
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutImportedByInput;
    upsert?: Prisma.SourceFileUpsertWithoutImportedByInput;
    connect?: Prisma.SourceFileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SourceFileUpdateToOneWithWhereWithoutImportedByInput, Prisma.SourceFileUpdateWithoutImportedByInput>, Prisma.SourceFileUncheckedUpdateWithoutImportedByInput>;
};
export type SourceFileUpdateOneWithoutImportsNestedInput = {
    create?: Prisma.XOR<Prisma.SourceFileCreateWithoutImportsInput, Prisma.SourceFileUncheckedCreateWithoutImportsInput>;
    connectOrCreate?: Prisma.SourceFileCreateOrConnectWithoutImportsInput;
    upsert?: Prisma.SourceFileUpsertWithoutImportsInput;
    disconnect?: Prisma.SourceFileWhereInput | boolean;
    delete?: Prisma.SourceFileWhereInput | boolean;
    connect?: Prisma.SourceFileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SourceFileUpdateToOneWithWhereWithoutImportsInput, Prisma.SourceFileUpdateWithoutImportsInput>, Prisma.SourceFileUncheckedUpdateWithoutImportsInput>;
};
export type SourceFileCreateWithoutProjectInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    imports?: Prisma.DependencyCreateNestedManyWithoutTargetFileInput;
    importedBy?: Prisma.DependencyCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileUncheckedCreateWithoutProjectInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    imports?: Prisma.DependencyUncheckedCreateNestedManyWithoutTargetFileInput;
    importedBy?: Prisma.DependencyUncheckedCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileCreateOrConnectWithoutProjectInput = {
    where: Prisma.SourceFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput>;
};
export type SourceFileCreateManyProjectInputEnvelope = {
    data: Prisma.SourceFileCreateManyProjectInput | Prisma.SourceFileCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type SourceFileUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.SourceFileWhereUniqueInput;
    update: Prisma.XOR<Prisma.SourceFileUpdateWithoutProjectInput, Prisma.SourceFileUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutProjectInput, Prisma.SourceFileUncheckedCreateWithoutProjectInput>;
};
export type SourceFileUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.SourceFileWhereUniqueInput;
    data: Prisma.XOR<Prisma.SourceFileUpdateWithoutProjectInput, Prisma.SourceFileUncheckedUpdateWithoutProjectInput>;
};
export type SourceFileUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.SourceFileScalarWhereInput;
    data: Prisma.XOR<Prisma.SourceFileUpdateManyMutationInput, Prisma.SourceFileUncheckedUpdateManyWithoutProjectInput>;
};
export type SourceFileScalarWhereInput = {
    AND?: Prisma.SourceFileScalarWhereInput | Prisma.SourceFileScalarWhereInput[];
    OR?: Prisma.SourceFileScalarWhereInput[];
    NOT?: Prisma.SourceFileScalarWhereInput | Prisma.SourceFileScalarWhereInput[];
    id?: Prisma.StringFilter<"SourceFile"> | string;
    filePath?: Prisma.StringFilter<"SourceFile"> | string;
    extension?: Prisma.StringFilter<"SourceFile"> | string;
    content?: Prisma.StringNullableFilter<"SourceFile"> | string | null;
    projectId?: Prisma.StringFilter<"SourceFile"> | string;
};
export type SourceFileCreateWithoutImportedByInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    project: Prisma.ProjectCreateNestedOneWithoutFilesInput;
    imports?: Prisma.DependencyCreateNestedManyWithoutTargetFileInput;
};
export type SourceFileUncheckedCreateWithoutImportedByInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    projectId: string;
    imports?: Prisma.DependencyUncheckedCreateNestedManyWithoutTargetFileInput;
};
export type SourceFileCreateOrConnectWithoutImportedByInput = {
    where: Prisma.SourceFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutImportedByInput, Prisma.SourceFileUncheckedCreateWithoutImportedByInput>;
};
export type SourceFileCreateWithoutImportsInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    project: Prisma.ProjectCreateNestedOneWithoutFilesInput;
    importedBy?: Prisma.DependencyCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileUncheckedCreateWithoutImportsInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
    projectId: string;
    importedBy?: Prisma.DependencyUncheckedCreateNestedManyWithoutSourceFileInput;
};
export type SourceFileCreateOrConnectWithoutImportsInput = {
    where: Prisma.SourceFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutImportsInput, Prisma.SourceFileUncheckedCreateWithoutImportsInput>;
};
export type SourceFileUpsertWithoutImportedByInput = {
    update: Prisma.XOR<Prisma.SourceFileUpdateWithoutImportedByInput, Prisma.SourceFileUncheckedUpdateWithoutImportedByInput>;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutImportedByInput, Prisma.SourceFileUncheckedCreateWithoutImportedByInput>;
    where?: Prisma.SourceFileWhereInput;
};
export type SourceFileUpdateToOneWithWhereWithoutImportedByInput = {
    where?: Prisma.SourceFileWhereInput;
    data: Prisma.XOR<Prisma.SourceFileUpdateWithoutImportedByInput, Prisma.SourceFileUncheckedUpdateWithoutImportedByInput>;
};
export type SourceFileUpdateWithoutImportedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    project?: Prisma.ProjectUpdateOneRequiredWithoutFilesNestedInput;
    imports?: Prisma.DependencyUpdateManyWithoutTargetFileNestedInput;
};
export type SourceFileUncheckedUpdateWithoutImportedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    imports?: Prisma.DependencyUncheckedUpdateManyWithoutTargetFileNestedInput;
};
export type SourceFileUpsertWithoutImportsInput = {
    update: Prisma.XOR<Prisma.SourceFileUpdateWithoutImportsInput, Prisma.SourceFileUncheckedUpdateWithoutImportsInput>;
    create: Prisma.XOR<Prisma.SourceFileCreateWithoutImportsInput, Prisma.SourceFileUncheckedCreateWithoutImportsInput>;
    where?: Prisma.SourceFileWhereInput;
};
export type SourceFileUpdateToOneWithWhereWithoutImportsInput = {
    where?: Prisma.SourceFileWhereInput;
    data: Prisma.XOR<Prisma.SourceFileUpdateWithoutImportsInput, Prisma.SourceFileUncheckedUpdateWithoutImportsInput>;
};
export type SourceFileUpdateWithoutImportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    project?: Prisma.ProjectUpdateOneRequiredWithoutFilesNestedInput;
    importedBy?: Prisma.DependencyUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileUncheckedUpdateWithoutImportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    importedBy?: Prisma.DependencyUncheckedUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileCreateManyProjectInput = {
    id?: string;
    filePath: string;
    extension: string;
    content?: string | null;
};
export type SourceFileUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imports?: Prisma.DependencyUpdateManyWithoutTargetFileNestedInput;
    importedBy?: Prisma.DependencyUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imports?: Prisma.DependencyUncheckedUpdateManyWithoutTargetFileNestedInput;
    importedBy?: Prisma.DependencyUncheckedUpdateManyWithoutSourceFileNestedInput;
};
export type SourceFileUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    filePath?: Prisma.StringFieldUpdateOperationsInput | string;
    extension?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SourceFileCountOutputType = {
    imports: number;
    importedBy: number;
};
export type SourceFileCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    imports?: boolean | SourceFileCountOutputTypeCountImportsArgs;
    importedBy?: boolean | SourceFileCountOutputTypeCountImportedByArgs;
};
export type SourceFileCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileCountOutputTypeSelect<ExtArgs> | null;
};
export type SourceFileCountOutputTypeCountImportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
};
export type SourceFileCountOutputTypeCountImportedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DependencyWhereInput;
};
export type SourceFileSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    filePath?: boolean;
    extension?: boolean;
    content?: boolean;
    projectId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    imports?: boolean | Prisma.SourceFile$importsArgs<ExtArgs>;
    importedBy?: boolean | Prisma.SourceFile$importedByArgs<ExtArgs>;
    _count?: boolean | Prisma.SourceFileCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sourceFile"]>;
export type SourceFileSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    filePath?: boolean;
    extension?: boolean;
    content?: boolean;
    projectId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sourceFile"]>;
export type SourceFileSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    filePath?: boolean;
    extension?: boolean;
    content?: boolean;
    projectId?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sourceFile"]>;
export type SourceFileSelectScalar = {
    id?: boolean;
    filePath?: boolean;
    extension?: boolean;
    content?: boolean;
    projectId?: boolean;
};
export type SourceFileOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "filePath" | "extension" | "content" | "projectId", ExtArgs["result"]["sourceFile"]>;
export type SourceFileInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    imports?: boolean | Prisma.SourceFile$importsArgs<ExtArgs>;
    importedBy?: boolean | Prisma.SourceFile$importedByArgs<ExtArgs>;
    _count?: boolean | Prisma.SourceFileCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SourceFileIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type SourceFileIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $SourceFilePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SourceFile";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
        imports: Prisma.$DependencyPayload<ExtArgs>[];
        importedBy: Prisma.$DependencyPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        filePath: string;
        extension: string;
        content: string | null;
        projectId: string;
    }, ExtArgs["result"]["sourceFile"]>;
    composites: {};
};
export type SourceFileGetPayload<S extends boolean | null | undefined | SourceFileDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SourceFilePayload, S>;
export type SourceFileCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SourceFileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SourceFileCountAggregateInputType | true;
};
export interface SourceFileDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SourceFile'];
        meta: {
            name: 'SourceFile';
        };
    };
    findUnique<T extends SourceFileFindUniqueArgs>(args: Prisma.SelectSubset<T, SourceFileFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SourceFileFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SourceFileFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SourceFileFindFirstArgs>(args?: Prisma.SelectSubset<T, SourceFileFindFirstArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SourceFileFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SourceFileFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SourceFileFindManyArgs>(args?: Prisma.SelectSubset<T, SourceFileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SourceFileCreateArgs>(args: Prisma.SelectSubset<T, SourceFileCreateArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SourceFileCreateManyArgs>(args?: Prisma.SelectSubset<T, SourceFileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SourceFileCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SourceFileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SourceFileDeleteArgs>(args: Prisma.SelectSubset<T, SourceFileDeleteArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SourceFileUpdateArgs>(args: Prisma.SelectSubset<T, SourceFileUpdateArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SourceFileDeleteManyArgs>(args?: Prisma.SelectSubset<T, SourceFileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SourceFileUpdateManyArgs>(args: Prisma.SelectSubset<T, SourceFileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SourceFileUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SourceFileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SourceFileUpsertArgs>(args: Prisma.SelectSubset<T, SourceFileUpsertArgs<ExtArgs>>): Prisma.Prisma__SourceFileClient<runtime.Types.Result.GetResult<Prisma.$SourceFilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SourceFileCountArgs>(args?: Prisma.Subset<T, SourceFileCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SourceFileCountAggregateOutputType> : number>;
    aggregate<T extends SourceFileAggregateArgs>(args: Prisma.Subset<T, SourceFileAggregateArgs>): Prisma.PrismaPromise<GetSourceFileAggregateType<T>>;
    groupBy<T extends SourceFileGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SourceFileGroupByArgs['orderBy'];
    } : {
        orderBy?: SourceFileGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SourceFileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSourceFileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SourceFileFieldRefs;
}
export interface Prisma__SourceFileClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    imports<T extends Prisma.SourceFile$importsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SourceFile$importsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    importedBy<T extends Prisma.SourceFile$importedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SourceFile$importedByArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SourceFileFieldRefs {
    readonly id: Prisma.FieldRef<"SourceFile", 'String'>;
    readonly filePath: Prisma.FieldRef<"SourceFile", 'String'>;
    readonly extension: Prisma.FieldRef<"SourceFile", 'String'>;
    readonly content: Prisma.FieldRef<"SourceFile", 'String'>;
    readonly projectId: Prisma.FieldRef<"SourceFile", 'String'>;
}
export type SourceFileFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SourceFileFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SourceFileFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SourceFileCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SourceFileCreateInput, Prisma.SourceFileUncheckedCreateInput>;
};
export type SourceFileCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SourceFileCreateManyInput | Prisma.SourceFileCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SourceFileCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    data: Prisma.SourceFileCreateManyInput | Prisma.SourceFileCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SourceFileIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SourceFileUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SourceFileUpdateInput, Prisma.SourceFileUncheckedUpdateInput>;
    where: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SourceFileUpdateManyMutationInput, Prisma.SourceFileUncheckedUpdateManyInput>;
    where?: Prisma.SourceFileWhereInput;
    limit?: number;
};
export type SourceFileUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SourceFileUpdateManyMutationInput, Prisma.SourceFileUncheckedUpdateManyInput>;
    where?: Prisma.SourceFileWhereInput;
    limit?: number;
    include?: Prisma.SourceFileIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SourceFileUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where: Prisma.SourceFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.SourceFileCreateInput, Prisma.SourceFileUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SourceFileUpdateInput, Prisma.SourceFileUncheckedUpdateInput>;
};
export type SourceFileDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
    where: Prisma.SourceFileWhereUniqueInput;
};
export type SourceFileDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SourceFileWhereInput;
    limit?: number;
};
export type SourceFile$importsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SourceFile$importedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SourceFileDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SourceFileSelect<ExtArgs> | null;
    omit?: Prisma.SourceFileOmit<ExtArgs> | null;
    include?: Prisma.SourceFileInclude<ExtArgs> | null;
};
