import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AnalysisResultModel = runtime.Types.Result.DefaultSelection<Prisma.$AnalysisResultPayload>;
export type AggregateAnalysisResult = {
    _count: AnalysisResultCountAggregateOutputType | null;
    _avg: AnalysisResultAvgAggregateOutputType | null;
    _sum: AnalysisResultSumAggregateOutputType | null;
    _min: AnalysisResultMinAggregateOutputType | null;
    _max: AnalysisResultMaxAggregateOutputType | null;
};
export type AnalysisResultAvgAggregateOutputType = {
    totalFiles: number | null;
    totalImports: number | null;
    totalExports: number | null;
};
export type AnalysisResultSumAggregateOutputType = {
    totalFiles: number | null;
    totalImports: number | null;
    totalExports: number | null;
};
export type AnalysisResultMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    totalFiles: number | null;
    totalImports: number | null;
    totalExports: number | null;
    createdAt: Date | null;
};
export type AnalysisResultMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    totalFiles: number | null;
    totalImports: number | null;
    totalExports: number | null;
    createdAt: Date | null;
};
export type AnalysisResultCountAggregateOutputType = {
    id: number;
    projectId: number;
    totalFiles: number;
    totalImports: number;
    totalExports: number;
    createdAt: number;
    _all: number;
};
export type AnalysisResultAvgAggregateInputType = {
    totalFiles?: true;
    totalImports?: true;
    totalExports?: true;
};
export type AnalysisResultSumAggregateInputType = {
    totalFiles?: true;
    totalImports?: true;
    totalExports?: true;
};
export type AnalysisResultMinAggregateInputType = {
    id?: true;
    projectId?: true;
    totalFiles?: true;
    totalImports?: true;
    totalExports?: true;
    createdAt?: true;
};
export type AnalysisResultMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    totalFiles?: true;
    totalImports?: true;
    totalExports?: true;
    createdAt?: true;
};
export type AnalysisResultCountAggregateInputType = {
    id?: true;
    projectId?: true;
    totalFiles?: true;
    totalImports?: true;
    totalExports?: true;
    createdAt?: true;
    _all?: true;
};
export type AnalysisResultAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalysisResultWhereInput;
    orderBy?: Prisma.AnalysisResultOrderByWithRelationInput | Prisma.AnalysisResultOrderByWithRelationInput[];
    cursor?: Prisma.AnalysisResultWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AnalysisResultCountAggregateInputType;
    _avg?: AnalysisResultAvgAggregateInputType;
    _sum?: AnalysisResultSumAggregateInputType;
    _min?: AnalysisResultMinAggregateInputType;
    _max?: AnalysisResultMaxAggregateInputType;
};
export type GetAnalysisResultAggregateType<T extends AnalysisResultAggregateArgs> = {
    [P in keyof T & keyof AggregateAnalysisResult]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnalysisResult[P]> : Prisma.GetScalarType<T[P], AggregateAnalysisResult[P]>;
};
export type AnalysisResultGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalysisResultWhereInput;
    orderBy?: Prisma.AnalysisResultOrderByWithAggregationInput | Prisma.AnalysisResultOrderByWithAggregationInput[];
    by: Prisma.AnalysisResultScalarFieldEnum[] | Prisma.AnalysisResultScalarFieldEnum;
    having?: Prisma.AnalysisResultScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AnalysisResultCountAggregateInputType | true;
    _avg?: AnalysisResultAvgAggregateInputType;
    _sum?: AnalysisResultSumAggregateInputType;
    _min?: AnalysisResultMinAggregateInputType;
    _max?: AnalysisResultMaxAggregateInputType;
};
export type AnalysisResultGroupByOutputType = {
    id: string;
    projectId: string;
    totalFiles: number;
    totalImports: number;
    totalExports: number;
    createdAt: Date;
    _count: AnalysisResultCountAggregateOutputType | null;
    _avg: AnalysisResultAvgAggregateOutputType | null;
    _sum: AnalysisResultSumAggregateOutputType | null;
    _min: AnalysisResultMinAggregateOutputType | null;
    _max: AnalysisResultMaxAggregateOutputType | null;
};
export type GetAnalysisResultGroupByPayload<T extends AnalysisResultGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AnalysisResultGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AnalysisResultGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AnalysisResultGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AnalysisResultGroupByOutputType[P]>;
}>>;
export type AnalysisResultWhereInput = {
    AND?: Prisma.AnalysisResultWhereInput | Prisma.AnalysisResultWhereInput[];
    OR?: Prisma.AnalysisResultWhereInput[];
    NOT?: Prisma.AnalysisResultWhereInput | Prisma.AnalysisResultWhereInput[];
    id?: Prisma.StringFilter<"AnalysisResult"> | string;
    projectId?: Prisma.StringFilter<"AnalysisResult"> | string;
    totalFiles?: Prisma.IntFilter<"AnalysisResult"> | number;
    totalImports?: Prisma.IntFilter<"AnalysisResult"> | number;
    totalExports?: Prisma.IntFilter<"AnalysisResult"> | number;
    createdAt?: Prisma.DateTimeFilter<"AnalysisResult"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
};
export type AnalysisResultOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
};
export type AnalysisResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    projectId?: string;
    AND?: Prisma.AnalysisResultWhereInput | Prisma.AnalysisResultWhereInput[];
    OR?: Prisma.AnalysisResultWhereInput[];
    NOT?: Prisma.AnalysisResultWhereInput | Prisma.AnalysisResultWhereInput[];
    totalFiles?: Prisma.IntFilter<"AnalysisResult"> | number;
    totalImports?: Prisma.IntFilter<"AnalysisResult"> | number;
    totalExports?: Prisma.IntFilter<"AnalysisResult"> | number;
    createdAt?: Prisma.DateTimeFilter<"AnalysisResult"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
}, "id" | "projectId">;
export type AnalysisResultOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AnalysisResultCountOrderByAggregateInput;
    _avg?: Prisma.AnalysisResultAvgOrderByAggregateInput;
    _max?: Prisma.AnalysisResultMaxOrderByAggregateInput;
    _min?: Prisma.AnalysisResultMinOrderByAggregateInput;
    _sum?: Prisma.AnalysisResultSumOrderByAggregateInput;
};
export type AnalysisResultScalarWhereWithAggregatesInput = {
    AND?: Prisma.AnalysisResultScalarWhereWithAggregatesInput | Prisma.AnalysisResultScalarWhereWithAggregatesInput[];
    OR?: Prisma.AnalysisResultScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AnalysisResultScalarWhereWithAggregatesInput | Prisma.AnalysisResultScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AnalysisResult"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"AnalysisResult"> | string;
    totalFiles?: Prisma.IntWithAggregatesFilter<"AnalysisResult"> | number;
    totalImports?: Prisma.IntWithAggregatesFilter<"AnalysisResult"> | number;
    totalExports?: Prisma.IntWithAggregatesFilter<"AnalysisResult"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AnalysisResult"> | Date | string;
};
export type AnalysisResultCreateInput = {
    id?: string;
    totalFiles?: number;
    totalImports?: number;
    totalExports?: number;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAnalysisInput;
};
export type AnalysisResultUncheckedCreateInput = {
    id?: string;
    projectId: string;
    totalFiles?: number;
    totalImports?: number;
    totalExports?: number;
    createdAt?: Date | string;
};
export type AnalysisResultUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAnalysisNestedInput;
};
export type AnalysisResultUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalysisResultCreateManyInput = {
    id?: string;
    projectId: string;
    totalFiles?: number;
    totalImports?: number;
    totalExports?: number;
    createdAt?: Date | string;
};
export type AnalysisResultUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalysisResultUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalysisResultNullableScalarRelationFilter = {
    is?: Prisma.AnalysisResultWhereInput | null;
    isNot?: Prisma.AnalysisResultWhereInput | null;
};
export type AnalysisResultCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnalysisResultAvgOrderByAggregateInput = {
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
};
export type AnalysisResultMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnalysisResultMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnalysisResultSumOrderByAggregateInput = {
    totalFiles?: Prisma.SortOrder;
    totalImports?: Prisma.SortOrder;
    totalExports?: Prisma.SortOrder;
};
export type AnalysisResultCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.AnalysisResultCreateOrConnectWithoutProjectInput;
    connect?: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultUncheckedCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.AnalysisResultCreateOrConnectWithoutProjectInput;
    connect?: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.AnalysisResultCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.AnalysisResultUpsertWithoutProjectInput;
    disconnect?: Prisma.AnalysisResultWhereInput | boolean;
    delete?: Prisma.AnalysisResultWhereInput | boolean;
    connect?: Prisma.AnalysisResultWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AnalysisResultUpdateToOneWithWhereWithoutProjectInput, Prisma.AnalysisResultUpdateWithoutProjectInput>, Prisma.AnalysisResultUncheckedUpdateWithoutProjectInput>;
};
export type AnalysisResultUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.AnalysisResultCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.AnalysisResultUpsertWithoutProjectInput;
    disconnect?: Prisma.AnalysisResultWhereInput | boolean;
    delete?: Prisma.AnalysisResultWhereInput | boolean;
    connect?: Prisma.AnalysisResultWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AnalysisResultUpdateToOneWithWhereWithoutProjectInput, Prisma.AnalysisResultUpdateWithoutProjectInput>, Prisma.AnalysisResultUncheckedUpdateWithoutProjectInput>;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type AnalysisResultCreateWithoutProjectInput = {
    id?: string;
    totalFiles?: number;
    totalImports?: number;
    totalExports?: number;
    createdAt?: Date | string;
};
export type AnalysisResultUncheckedCreateWithoutProjectInput = {
    id?: string;
    totalFiles?: number;
    totalImports?: number;
    totalExports?: number;
    createdAt?: Date | string;
};
export type AnalysisResultCreateOrConnectWithoutProjectInput = {
    where: Prisma.AnalysisResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
};
export type AnalysisResultUpsertWithoutProjectInput = {
    update: Prisma.XOR<Prisma.AnalysisResultUpdateWithoutProjectInput, Prisma.AnalysisResultUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.AnalysisResultCreateWithoutProjectInput, Prisma.AnalysisResultUncheckedCreateWithoutProjectInput>;
    where?: Prisma.AnalysisResultWhereInput;
};
export type AnalysisResultUpdateToOneWithWhereWithoutProjectInput = {
    where?: Prisma.AnalysisResultWhereInput;
    data: Prisma.XOR<Prisma.AnalysisResultUpdateWithoutProjectInput, Prisma.AnalysisResultUncheckedUpdateWithoutProjectInput>;
};
export type AnalysisResultUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalysisResultUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    totalFiles?: Prisma.IntFieldUpdateOperationsInput | number;
    totalImports?: Prisma.IntFieldUpdateOperationsInput | number;
    totalExports?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalysisResultSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    totalFiles?: boolean;
    totalImports?: boolean;
    totalExports?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analysisResult"]>;
export type AnalysisResultSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    totalFiles?: boolean;
    totalImports?: boolean;
    totalExports?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analysisResult"]>;
export type AnalysisResultSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    totalFiles?: boolean;
    totalImports?: boolean;
    totalExports?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analysisResult"]>;
export type AnalysisResultSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    totalFiles?: boolean;
    totalImports?: boolean;
    totalExports?: boolean;
    createdAt?: boolean;
};
export type AnalysisResultOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "totalFiles" | "totalImports" | "totalExports" | "createdAt", ExtArgs["result"]["analysisResult"]>;
export type AnalysisResultInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type AnalysisResultIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type AnalysisResultIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $AnalysisResultPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AnalysisResult";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        totalFiles: number;
        totalImports: number;
        totalExports: number;
        createdAt: Date;
    }, ExtArgs["result"]["analysisResult"]>;
    composites: {};
};
export type AnalysisResultGetPayload<S extends boolean | null | undefined | AnalysisResultDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload, S>;
export type AnalysisResultCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AnalysisResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnalysisResultCountAggregateInputType | true;
};
export interface AnalysisResultDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AnalysisResult'];
        meta: {
            name: 'AnalysisResult';
        };
    };
    findUnique<T extends AnalysisResultFindUniqueArgs>(args: Prisma.SelectSubset<T, AnalysisResultFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AnalysisResultFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnalysisResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AnalysisResultFindFirstArgs>(args?: Prisma.SelectSubset<T, AnalysisResultFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AnalysisResultFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnalysisResultFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AnalysisResultFindManyArgs>(args?: Prisma.SelectSubset<T, AnalysisResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AnalysisResultCreateArgs>(args: Prisma.SelectSubset<T, AnalysisResultCreateArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AnalysisResultCreateManyArgs>(args?: Prisma.SelectSubset<T, AnalysisResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AnalysisResultCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AnalysisResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AnalysisResultDeleteArgs>(args: Prisma.SelectSubset<T, AnalysisResultDeleteArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AnalysisResultUpdateArgs>(args: Prisma.SelectSubset<T, AnalysisResultUpdateArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AnalysisResultDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnalysisResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AnalysisResultUpdateManyArgs>(args: Prisma.SelectSubset<T, AnalysisResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AnalysisResultUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AnalysisResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AnalysisResultUpsertArgs>(args: Prisma.SelectSubset<T, AnalysisResultUpsertArgs<ExtArgs>>): Prisma.Prisma__AnalysisResultClient<runtime.Types.Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AnalysisResultCountArgs>(args?: Prisma.Subset<T, AnalysisResultCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AnalysisResultCountAggregateOutputType> : number>;
    aggregate<T extends AnalysisResultAggregateArgs>(args: Prisma.Subset<T, AnalysisResultAggregateArgs>): Prisma.PrismaPromise<GetAnalysisResultAggregateType<T>>;
    groupBy<T extends AnalysisResultGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AnalysisResultGroupByArgs['orderBy'];
    } : {
        orderBy?: AnalysisResultGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AnalysisResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalysisResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AnalysisResultFieldRefs;
}
export interface Prisma__AnalysisResultClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AnalysisResultFieldRefs {
    readonly id: Prisma.FieldRef<"AnalysisResult", 'String'>;
    readonly projectId: Prisma.FieldRef<"AnalysisResult", 'String'>;
    readonly totalFiles: Prisma.FieldRef<"AnalysisResult", 'Int'>;
    readonly totalImports: Prisma.FieldRef<"AnalysisResult", 'Int'>;
    readonly totalExports: Prisma.FieldRef<"AnalysisResult", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"AnalysisResult", 'DateTime'>;
}
export type AnalysisResultFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where?: Prisma.AnalysisResultWhereInput;
    orderBy?: Prisma.AnalysisResultOrderByWithRelationInput | Prisma.AnalysisResultOrderByWithRelationInput[];
    cursor?: Prisma.AnalysisResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnalysisResultScalarFieldEnum | Prisma.AnalysisResultScalarFieldEnum[];
};
export type AnalysisResultFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where?: Prisma.AnalysisResultWhereInput;
    orderBy?: Prisma.AnalysisResultOrderByWithRelationInput | Prisma.AnalysisResultOrderByWithRelationInput[];
    cursor?: Prisma.AnalysisResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnalysisResultScalarFieldEnum | Prisma.AnalysisResultScalarFieldEnum[];
};
export type AnalysisResultFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where?: Prisma.AnalysisResultWhereInput;
    orderBy?: Prisma.AnalysisResultOrderByWithRelationInput | Prisma.AnalysisResultOrderByWithRelationInput[];
    cursor?: Prisma.AnalysisResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnalysisResultScalarFieldEnum | Prisma.AnalysisResultScalarFieldEnum[];
};
export type AnalysisResultCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnalysisResultCreateInput, Prisma.AnalysisResultUncheckedCreateInput>;
};
export type AnalysisResultCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AnalysisResultCreateManyInput | Prisma.AnalysisResultCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AnalysisResultCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    data: Prisma.AnalysisResultCreateManyInput | Prisma.AnalysisResultCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AnalysisResultIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AnalysisResultUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnalysisResultUpdateInput, Prisma.AnalysisResultUncheckedUpdateInput>;
    where: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AnalysisResultUpdateManyMutationInput, Prisma.AnalysisResultUncheckedUpdateManyInput>;
    where?: Prisma.AnalysisResultWhereInput;
    limit?: number;
};
export type AnalysisResultUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnalysisResultUpdateManyMutationInput, Prisma.AnalysisResultUncheckedUpdateManyInput>;
    where?: Prisma.AnalysisResultWhereInput;
    limit?: number;
    include?: Prisma.AnalysisResultIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AnalysisResultUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where: Prisma.AnalysisResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnalysisResultCreateInput, Prisma.AnalysisResultUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AnalysisResultUpdateInput, Prisma.AnalysisResultUncheckedUpdateInput>;
};
export type AnalysisResultDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
    where: Prisma.AnalysisResultWhereUniqueInput;
};
export type AnalysisResultDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalysisResultWhereInput;
    limit?: number;
};
export type AnalysisResultDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnalysisResultSelect<ExtArgs> | null;
    omit?: Prisma.AnalysisResultOmit<ExtArgs> | null;
    include?: Prisma.AnalysisResultInclude<ExtArgs> | null;
};
