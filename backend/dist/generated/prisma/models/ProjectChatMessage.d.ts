import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProjectChatMessageModel = runtime.Types.Result.DefaultSelection<Prisma.$ProjectChatMessagePayload>;
export type AggregateProjectChatMessage = {
    _count: ProjectChatMessageCountAggregateOutputType | null;
    _min: ProjectChatMessageMinAggregateOutputType | null;
    _max: ProjectChatMessageMaxAggregateOutputType | null;
};
export type ProjectChatMessageMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    role: string | null;
    text: string | null;
    model: string | null;
    createdAt: Date | null;
};
export type ProjectChatMessageMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    role: string | null;
    text: string | null;
    model: string | null;
    createdAt: Date | null;
};
export type ProjectChatMessageCountAggregateOutputType = {
    id: number;
    projectId: number;
    role: number;
    text: number;
    referencedFiles: number;
    model: number;
    createdAt: number;
    _all: number;
};
export type ProjectChatMessageMinAggregateInputType = {
    id?: true;
    projectId?: true;
    role?: true;
    text?: true;
    model?: true;
    createdAt?: true;
};
export type ProjectChatMessageMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    role?: true;
    text?: true;
    model?: true;
    createdAt?: true;
};
export type ProjectChatMessageCountAggregateInputType = {
    id?: true;
    projectId?: true;
    role?: true;
    text?: true;
    referencedFiles?: true;
    model?: true;
    createdAt?: true;
    _all?: true;
};
export type ProjectChatMessageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectChatMessageWhereInput;
    orderBy?: Prisma.ProjectChatMessageOrderByWithRelationInput | Prisma.ProjectChatMessageOrderByWithRelationInput[];
    cursor?: Prisma.ProjectChatMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProjectChatMessageCountAggregateInputType;
    _min?: ProjectChatMessageMinAggregateInputType;
    _max?: ProjectChatMessageMaxAggregateInputType;
};
export type GetProjectChatMessageAggregateType<T extends ProjectChatMessageAggregateArgs> = {
    [P in keyof T & keyof AggregateProjectChatMessage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProjectChatMessage[P]> : Prisma.GetScalarType<T[P], AggregateProjectChatMessage[P]>;
};
export type ProjectChatMessageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectChatMessageWhereInput;
    orderBy?: Prisma.ProjectChatMessageOrderByWithAggregationInput | Prisma.ProjectChatMessageOrderByWithAggregationInput[];
    by: Prisma.ProjectChatMessageScalarFieldEnum[] | Prisma.ProjectChatMessageScalarFieldEnum;
    having?: Prisma.ProjectChatMessageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProjectChatMessageCountAggregateInputType | true;
    _min?: ProjectChatMessageMinAggregateInputType;
    _max?: ProjectChatMessageMaxAggregateInputType;
};
export type ProjectChatMessageGroupByOutputType = {
    id: string;
    projectId: string;
    role: string;
    text: string;
    referencedFiles: string[];
    model: string | null;
    createdAt: Date;
    _count: ProjectChatMessageCountAggregateOutputType | null;
    _min: ProjectChatMessageMinAggregateOutputType | null;
    _max: ProjectChatMessageMaxAggregateOutputType | null;
};
export type GetProjectChatMessageGroupByPayload<T extends ProjectChatMessageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProjectChatMessageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProjectChatMessageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProjectChatMessageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProjectChatMessageGroupByOutputType[P]>;
}>>;
export type ProjectChatMessageWhereInput = {
    AND?: Prisma.ProjectChatMessageWhereInput | Prisma.ProjectChatMessageWhereInput[];
    OR?: Prisma.ProjectChatMessageWhereInput[];
    NOT?: Prisma.ProjectChatMessageWhereInput | Prisma.ProjectChatMessageWhereInput[];
    id?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    projectId?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    role?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    text?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    referencedFiles?: Prisma.StringNullableListFilter<"ProjectChatMessage">;
    model?: Prisma.StringNullableFilter<"ProjectChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ProjectChatMessage"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
};
export type ProjectChatMessageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    referencedFiles?: Prisma.SortOrder;
    model?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
};
export type ProjectChatMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProjectChatMessageWhereInput | Prisma.ProjectChatMessageWhereInput[];
    OR?: Prisma.ProjectChatMessageWhereInput[];
    NOT?: Prisma.ProjectChatMessageWhereInput | Prisma.ProjectChatMessageWhereInput[];
    projectId?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    role?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    text?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    referencedFiles?: Prisma.StringNullableListFilter<"ProjectChatMessage">;
    model?: Prisma.StringNullableFilter<"ProjectChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ProjectChatMessage"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
}, "id">;
export type ProjectChatMessageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    referencedFiles?: Prisma.SortOrder;
    model?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ProjectChatMessageCountOrderByAggregateInput;
    _max?: Prisma.ProjectChatMessageMaxOrderByAggregateInput;
    _min?: Prisma.ProjectChatMessageMinOrderByAggregateInput;
};
export type ProjectChatMessageScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProjectChatMessageScalarWhereWithAggregatesInput | Prisma.ProjectChatMessageScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProjectChatMessageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProjectChatMessageScalarWhereWithAggregatesInput | Prisma.ProjectChatMessageScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ProjectChatMessage"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"ProjectChatMessage"> | string;
    role?: Prisma.StringWithAggregatesFilter<"ProjectChatMessage"> | string;
    text?: Prisma.StringWithAggregatesFilter<"ProjectChatMessage"> | string;
    referencedFiles?: Prisma.StringNullableListFilter<"ProjectChatMessage">;
    model?: Prisma.StringNullableWithAggregatesFilter<"ProjectChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ProjectChatMessage"> | Date | string;
};
export type ProjectChatMessageCreateInput = {
    id?: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutChatMessagesInput;
};
export type ProjectChatMessageUncheckedCreateInput = {
    id?: string;
    projectId: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
};
export type ProjectChatMessageUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutChatMessagesNestedInput;
};
export type ProjectChatMessageUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageCreateManyInput = {
    id?: string;
    projectId: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
};
export type ProjectChatMessageUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageListRelationFilter = {
    every?: Prisma.ProjectChatMessageWhereInput;
    some?: Prisma.ProjectChatMessageWhereInput;
    none?: Prisma.ProjectChatMessageWhereInput;
};
export type ProjectChatMessageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    has?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    hasEvery?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    hasSome?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    isEmpty?: boolean;
};
export type ProjectChatMessageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    referencedFiles?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ProjectChatMessageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ProjectChatMessageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ProjectChatMessageCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput> | Prisma.ProjectChatMessageCreateWithoutProjectInput[] | Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput | Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.ProjectChatMessageCreateManyProjectInputEnvelope;
    connect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
};
export type ProjectChatMessageUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput> | Prisma.ProjectChatMessageCreateWithoutProjectInput[] | Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput | Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.ProjectChatMessageCreateManyProjectInputEnvelope;
    connect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
};
export type ProjectChatMessageUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput> | Prisma.ProjectChatMessageCreateWithoutProjectInput[] | Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput | Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.ProjectChatMessageUpsertWithWhereUniqueWithoutProjectInput | Prisma.ProjectChatMessageUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.ProjectChatMessageCreateManyProjectInputEnvelope;
    set?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    delete?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    connect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    update?: Prisma.ProjectChatMessageUpdateWithWhereUniqueWithoutProjectInput | Prisma.ProjectChatMessageUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.ProjectChatMessageUpdateManyWithWhereWithoutProjectInput | Prisma.ProjectChatMessageUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.ProjectChatMessageScalarWhereInput | Prisma.ProjectChatMessageScalarWhereInput[];
};
export type ProjectChatMessageUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput> | Prisma.ProjectChatMessageCreateWithoutProjectInput[] | Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput | Prisma.ProjectChatMessageCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.ProjectChatMessageUpsertWithWhereUniqueWithoutProjectInput | Prisma.ProjectChatMessageUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.ProjectChatMessageCreateManyProjectInputEnvelope;
    set?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    delete?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    connect?: Prisma.ProjectChatMessageWhereUniqueInput | Prisma.ProjectChatMessageWhereUniqueInput[];
    update?: Prisma.ProjectChatMessageUpdateWithWhereUniqueWithoutProjectInput | Prisma.ProjectChatMessageUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.ProjectChatMessageUpdateManyWithWhereWithoutProjectInput | Prisma.ProjectChatMessageUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.ProjectChatMessageScalarWhereInput | Prisma.ProjectChatMessageScalarWhereInput[];
};
export type ProjectChatMessageCreatereferencedFilesInput = {
    set: string[];
};
export type ProjectChatMessageUpdatereferencedFilesInput = {
    set?: string[];
    push?: string | string[];
};
export type ProjectChatMessageCreateWithoutProjectInput = {
    id?: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
};
export type ProjectChatMessageUncheckedCreateWithoutProjectInput = {
    id?: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
};
export type ProjectChatMessageCreateOrConnectWithoutProjectInput = {
    where: Prisma.ProjectChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput>;
};
export type ProjectChatMessageCreateManyProjectInputEnvelope = {
    data: Prisma.ProjectChatMessageCreateManyProjectInput | Prisma.ProjectChatMessageCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type ProjectChatMessageUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.ProjectChatMessageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProjectChatMessageUpdateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.ProjectChatMessageCreateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedCreateWithoutProjectInput>;
};
export type ProjectChatMessageUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.ProjectChatMessageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProjectChatMessageUpdateWithoutProjectInput, Prisma.ProjectChatMessageUncheckedUpdateWithoutProjectInput>;
};
export type ProjectChatMessageUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.ProjectChatMessageScalarWhereInput;
    data: Prisma.XOR<Prisma.ProjectChatMessageUpdateManyMutationInput, Prisma.ProjectChatMessageUncheckedUpdateManyWithoutProjectInput>;
};
export type ProjectChatMessageScalarWhereInput = {
    AND?: Prisma.ProjectChatMessageScalarWhereInput | Prisma.ProjectChatMessageScalarWhereInput[];
    OR?: Prisma.ProjectChatMessageScalarWhereInput[];
    NOT?: Prisma.ProjectChatMessageScalarWhereInput | Prisma.ProjectChatMessageScalarWhereInput[];
    id?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    projectId?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    role?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    text?: Prisma.StringFilter<"ProjectChatMessage"> | string;
    referencedFiles?: Prisma.StringNullableListFilter<"ProjectChatMessage">;
    model?: Prisma.StringNullableFilter<"ProjectChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ProjectChatMessage"> | Date | string;
};
export type ProjectChatMessageCreateManyProjectInput = {
    id?: string;
    role: string;
    text: string;
    referencedFiles?: Prisma.ProjectChatMessageCreatereferencedFilesInput | string[];
    model?: string | null;
    createdAt?: Date | string;
};
export type ProjectChatMessageUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    referencedFiles?: Prisma.ProjectChatMessageUpdatereferencedFilesInput | string[];
    model?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectChatMessageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    role?: boolean;
    text?: boolean;
    referencedFiles?: boolean;
    model?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectChatMessage"]>;
export type ProjectChatMessageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    role?: boolean;
    text?: boolean;
    referencedFiles?: boolean;
    model?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectChatMessage"]>;
export type ProjectChatMessageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    role?: boolean;
    text?: boolean;
    referencedFiles?: boolean;
    model?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectChatMessage"]>;
export type ProjectChatMessageSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    role?: boolean;
    text?: boolean;
    referencedFiles?: boolean;
    model?: boolean;
    createdAt?: boolean;
};
export type ProjectChatMessageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "role" | "text" | "referencedFiles" | "model" | "createdAt", ExtArgs["result"]["projectChatMessage"]>;
export type ProjectChatMessageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type ProjectChatMessageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type ProjectChatMessageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $ProjectChatMessagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ProjectChatMessage";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        role: string;
        text: string;
        referencedFiles: string[];
        model: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["projectChatMessage"]>;
    composites: {};
};
export type ProjectChatMessageGetPayload<S extends boolean | null | undefined | ProjectChatMessageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload, S>;
export type ProjectChatMessageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProjectChatMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProjectChatMessageCountAggregateInputType | true;
};
export interface ProjectChatMessageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ProjectChatMessage'];
        meta: {
            name: 'ProjectChatMessage';
        };
    };
    findUnique<T extends ProjectChatMessageFindUniqueArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProjectChatMessageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProjectChatMessageFindFirstArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProjectChatMessageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProjectChatMessageFindManyArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProjectChatMessageCreateArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageCreateArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProjectChatMessageCreateManyArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProjectChatMessageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProjectChatMessageDeleteArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageDeleteArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProjectChatMessageUpdateArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageUpdateArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProjectChatMessageDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProjectChatMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProjectChatMessageUpdateManyArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProjectChatMessageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProjectChatMessageUpsertArgs>(args: Prisma.SelectSubset<T, ProjectChatMessageUpsertArgs<ExtArgs>>): Prisma.Prisma__ProjectChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ProjectChatMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProjectChatMessageCountArgs>(args?: Prisma.Subset<T, ProjectChatMessageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProjectChatMessageCountAggregateOutputType> : number>;
    aggregate<T extends ProjectChatMessageAggregateArgs>(args: Prisma.Subset<T, ProjectChatMessageAggregateArgs>): Prisma.PrismaPromise<GetProjectChatMessageAggregateType<T>>;
    groupBy<T extends ProjectChatMessageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProjectChatMessageGroupByArgs['orderBy'];
    } : {
        orderBy?: ProjectChatMessageGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProjectChatMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectChatMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProjectChatMessageFieldRefs;
}
export interface Prisma__ProjectChatMessageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProjectChatMessageFieldRefs {
    readonly id: Prisma.FieldRef<"ProjectChatMessage", 'String'>;
    readonly projectId: Prisma.FieldRef<"ProjectChatMessage", 'String'>;
    readonly role: Prisma.FieldRef<"ProjectChatMessage", 'String'>;
    readonly text: Prisma.FieldRef<"ProjectChatMessage", 'String'>;
    readonly referencedFiles: Prisma.FieldRef<"ProjectChatMessage", 'String[]'>;
    readonly model: Prisma.FieldRef<"ProjectChatMessage", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ProjectChatMessage", 'DateTime'>;
}
export type ProjectChatMessageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    where: Prisma.ProjectChatMessageWhereUniqueInput;
};
export type ProjectChatMessageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    where: Prisma.ProjectChatMessageWhereUniqueInput;
};
export type ProjectChatMessageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProjectChatMessageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProjectChatMessageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProjectChatMessageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectChatMessageCreateInput, Prisma.ProjectChatMessageUncheckedCreateInput>;
};
export type ProjectChatMessageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProjectChatMessageCreateManyInput | Prisma.ProjectChatMessageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProjectChatMessageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    data: Prisma.ProjectChatMessageCreateManyInput | Prisma.ProjectChatMessageCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProjectChatMessageIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProjectChatMessageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectChatMessageUpdateInput, Prisma.ProjectChatMessageUncheckedUpdateInput>;
    where: Prisma.ProjectChatMessageWhereUniqueInput;
};
export type ProjectChatMessageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProjectChatMessageUpdateManyMutationInput, Prisma.ProjectChatMessageUncheckedUpdateManyInput>;
    where?: Prisma.ProjectChatMessageWhereInput;
    limit?: number;
};
export type ProjectChatMessageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectChatMessageUpdateManyMutationInput, Prisma.ProjectChatMessageUncheckedUpdateManyInput>;
    where?: Prisma.ProjectChatMessageWhereInput;
    limit?: number;
    include?: Prisma.ProjectChatMessageIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProjectChatMessageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    where: Prisma.ProjectChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectChatMessageCreateInput, Prisma.ProjectChatMessageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProjectChatMessageUpdateInput, Prisma.ProjectChatMessageUncheckedUpdateInput>;
};
export type ProjectChatMessageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
    where: Prisma.ProjectChatMessageWhereUniqueInput;
};
export type ProjectChatMessageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectChatMessageWhereInput;
    limit?: number;
};
export type ProjectChatMessageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ProjectChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ProjectChatMessageInclude<ExtArgs> | null;
};
