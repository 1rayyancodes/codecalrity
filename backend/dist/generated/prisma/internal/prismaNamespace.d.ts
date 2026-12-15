import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Project: "Project";
    readonly SourceFile: "SourceFile";
    readonly Dependency: "Dependency";
    readonly AnalysisResult: "AnalysisResult";
    readonly CodeIntelligenceReport: "CodeIntelligenceReport";
    readonly CodeIntelligenceFinding: "CodeIntelligenceFinding";
    readonly ProjectChatMessage: "ProjectChatMessage";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "project" | "sourceFile" | "dependency" | "analysisResult" | "codeIntelligenceReport" | "codeIntelligenceFinding" | "projectChatMessage";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Project: {
            payload: Prisma.$ProjectPayload<ExtArgs>;
            fields: Prisma.ProjectFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProjectFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                findFirst: {
                    args: Prisma.ProjectFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                findMany: {
                    args: Prisma.ProjectFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                create: {
                    args: Prisma.ProjectCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                createMany: {
                    args: Prisma.ProjectCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProjectCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                delete: {
                    args: Prisma.ProjectDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                update: {
                    args: Prisma.ProjectUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                deleteMany: {
                    args: Prisma.ProjectDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProjectUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProjectUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                upsert: {
                    args: Prisma.ProjectUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                aggregate: {
                    args: Prisma.ProjectAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProject>;
                };
                groupBy: {
                    args: Prisma.ProjectGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProjectCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectCountAggregateOutputType> | number;
                };
            };
        };
        SourceFile: {
            payload: Prisma.$SourceFilePayload<ExtArgs>;
            fields: Prisma.SourceFileFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SourceFileFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SourceFileFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                findFirst: {
                    args: Prisma.SourceFileFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SourceFileFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                findMany: {
                    args: Prisma.SourceFileFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>[];
                };
                create: {
                    args: Prisma.SourceFileCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                createMany: {
                    args: Prisma.SourceFileCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SourceFileCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>[];
                };
                delete: {
                    args: Prisma.SourceFileDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                update: {
                    args: Prisma.SourceFileUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                deleteMany: {
                    args: Prisma.SourceFileDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SourceFileUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SourceFileUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>[];
                };
                upsert: {
                    args: Prisma.SourceFileUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SourceFilePayload>;
                };
                aggregate: {
                    args: Prisma.SourceFileAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSourceFile>;
                };
                groupBy: {
                    args: Prisma.SourceFileGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SourceFileGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SourceFileCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SourceFileCountAggregateOutputType> | number;
                };
            };
        };
        Dependency: {
            payload: Prisma.$DependencyPayload<ExtArgs>;
            fields: Prisma.DependencyFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DependencyFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DependencyFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                findFirst: {
                    args: Prisma.DependencyFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DependencyFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                findMany: {
                    args: Prisma.DependencyFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>[];
                };
                create: {
                    args: Prisma.DependencyCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                createMany: {
                    args: Prisma.DependencyCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DependencyCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>[];
                };
                delete: {
                    args: Prisma.DependencyDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                update: {
                    args: Prisma.DependencyUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                deleteMany: {
                    args: Prisma.DependencyDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DependencyUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DependencyUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>[];
                };
                upsert: {
                    args: Prisma.DependencyUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DependencyPayload>;
                };
                aggregate: {
                    args: Prisma.DependencyAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDependency>;
                };
                groupBy: {
                    args: Prisma.DependencyGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DependencyGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DependencyCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DependencyCountAggregateOutputType> | number;
                };
            };
        };
        AnalysisResult: {
            payload: Prisma.$AnalysisResultPayload<ExtArgs>;
            fields: Prisma.AnalysisResultFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AnalysisResultFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AnalysisResultFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                findFirst: {
                    args: Prisma.AnalysisResultFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AnalysisResultFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                findMany: {
                    args: Prisma.AnalysisResultFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[];
                };
                create: {
                    args: Prisma.AnalysisResultCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                createMany: {
                    args: Prisma.AnalysisResultCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AnalysisResultCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[];
                };
                delete: {
                    args: Prisma.AnalysisResultDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                update: {
                    args: Prisma.AnalysisResultUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                deleteMany: {
                    args: Prisma.AnalysisResultDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AnalysisResultUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AnalysisResultUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[];
                };
                upsert: {
                    args: Prisma.AnalysisResultUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalysisResultPayload>;
                };
                aggregate: {
                    args: Prisma.AnalysisResultAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAnalysisResult>;
                };
                groupBy: {
                    args: Prisma.AnalysisResultGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalysisResultGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AnalysisResultCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalysisResultCountAggregateOutputType> | number;
                };
            };
        };
        CodeIntelligenceReport: {
            payload: Prisma.$CodeIntelligenceReportPayload<ExtArgs>;
            fields: Prisma.CodeIntelligenceReportFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CodeIntelligenceReportFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CodeIntelligenceReportFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                findFirst: {
                    args: Prisma.CodeIntelligenceReportFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CodeIntelligenceReportFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                findMany: {
                    args: Prisma.CodeIntelligenceReportFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>[];
                };
                create: {
                    args: Prisma.CodeIntelligenceReportCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                createMany: {
                    args: Prisma.CodeIntelligenceReportCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CodeIntelligenceReportCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>[];
                };
                delete: {
                    args: Prisma.CodeIntelligenceReportDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                update: {
                    args: Prisma.CodeIntelligenceReportUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                deleteMany: {
                    args: Prisma.CodeIntelligenceReportDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CodeIntelligenceReportUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CodeIntelligenceReportUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>[];
                };
                upsert: {
                    args: Prisma.CodeIntelligenceReportUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceReportPayload>;
                };
                aggregate: {
                    args: Prisma.CodeIntelligenceReportAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCodeIntelligenceReport>;
                };
                groupBy: {
                    args: Prisma.CodeIntelligenceReportGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CodeIntelligenceReportGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CodeIntelligenceReportCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CodeIntelligenceReportCountAggregateOutputType> | number;
                };
            };
        };
        CodeIntelligenceFinding: {
            payload: Prisma.$CodeIntelligenceFindingPayload<ExtArgs>;
            fields: Prisma.CodeIntelligenceFindingFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CodeIntelligenceFindingFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CodeIntelligenceFindingFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                findFirst: {
                    args: Prisma.CodeIntelligenceFindingFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CodeIntelligenceFindingFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                findMany: {
                    args: Prisma.CodeIntelligenceFindingFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>[];
                };
                create: {
                    args: Prisma.CodeIntelligenceFindingCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                createMany: {
                    args: Prisma.CodeIntelligenceFindingCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CodeIntelligenceFindingCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>[];
                };
                delete: {
                    args: Prisma.CodeIntelligenceFindingDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                update: {
                    args: Prisma.CodeIntelligenceFindingUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                deleteMany: {
                    args: Prisma.CodeIntelligenceFindingDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CodeIntelligenceFindingUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CodeIntelligenceFindingUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>[];
                };
                upsert: {
                    args: Prisma.CodeIntelligenceFindingUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CodeIntelligenceFindingPayload>;
                };
                aggregate: {
                    args: Prisma.CodeIntelligenceFindingAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCodeIntelligenceFinding>;
                };
                groupBy: {
                    args: Prisma.CodeIntelligenceFindingGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CodeIntelligenceFindingGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CodeIntelligenceFindingCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CodeIntelligenceFindingCountAggregateOutputType> | number;
                };
            };
        };
        ProjectChatMessage: {
            payload: Prisma.$ProjectChatMessagePayload<ExtArgs>;
            fields: Prisma.ProjectChatMessageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProjectChatMessageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProjectChatMessageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                findFirst: {
                    args: Prisma.ProjectChatMessageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProjectChatMessageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                findMany: {
                    args: Prisma.ProjectChatMessageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>[];
                };
                create: {
                    args: Prisma.ProjectChatMessageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                createMany: {
                    args: Prisma.ProjectChatMessageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProjectChatMessageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>[];
                };
                delete: {
                    args: Prisma.ProjectChatMessageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                update: {
                    args: Prisma.ProjectChatMessageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                deleteMany: {
                    args: Prisma.ProjectChatMessageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProjectChatMessageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProjectChatMessageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>[];
                };
                upsert: {
                    args: Prisma.ProjectChatMessageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectChatMessagePayload>;
                };
                aggregate: {
                    args: Prisma.ProjectChatMessageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProjectChatMessage>;
                };
                groupBy: {
                    args: Prisma.ProjectChatMessageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectChatMessageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProjectChatMessageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectChatMessageCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const ProjectScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly hiddenFromRecent: "hiddenFromRecent";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum];
export declare const SourceFileScalarFieldEnum: {
    readonly id: "id";
    readonly filePath: "filePath";
    readonly extension: "extension";
    readonly content: "content";
    readonly projectId: "projectId";
};
export type SourceFileScalarFieldEnum = (typeof SourceFileScalarFieldEnum)[keyof typeof SourceFileScalarFieldEnum];
export declare const DependencyScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly sourceFileId: "sourceFileId";
    readonly targetFileId: "targetFileId";
};
export type DependencyScalarFieldEnum = (typeof DependencyScalarFieldEnum)[keyof typeof DependencyScalarFieldEnum];
export declare const AnalysisResultScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly totalFiles: "totalFiles";
    readonly totalImports: "totalImports";
    readonly totalExports: "totalExports";
    readonly createdAt: "createdAt";
};
export type AnalysisResultScalarFieldEnum = (typeof AnalysisResultScalarFieldEnum)[keyof typeof AnalysisResultScalarFieldEnum];
export declare const CodeIntelligenceReportScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly healthScore: "healthScore";
    readonly totalIssues: "totalIssues";
    readonly highCount: "highCount";
    readonly mediumCount: "mediumCount";
    readonly lowCount: "lowCount";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CodeIntelligenceReportScalarFieldEnum = (typeof CodeIntelligenceReportScalarFieldEnum)[keyof typeof CodeIntelligenceReportScalarFieldEnum];
export declare const CodeIntelligenceFindingScalarFieldEnum: {
    readonly id: "id";
    readonly reportId: "reportId";
    readonly projectId: "projectId";
    readonly title: "title";
    readonly category: "category";
    readonly severity: "severity";
    readonly filePath: "filePath";
    readonly lineNumber: "lineNumber";
    readonly explanation: "explanation";
    readonly impact: "impact";
    readonly suggestion: "suggestion";
    readonly createdAt: "createdAt";
};
export type CodeIntelligenceFindingScalarFieldEnum = (typeof CodeIntelligenceFindingScalarFieldEnum)[keyof typeof CodeIntelligenceFindingScalarFieldEnum];
export declare const ProjectChatMessageScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly role: "role";
    readonly text: "text";
    readonly referencedFiles: "referencedFiles";
    readonly model: "model";
    readonly createdAt: "createdAt";
};
export type ProjectChatMessageScalarFieldEnum = (typeof ProjectChatMessageScalarFieldEnum)[keyof typeof ProjectChatMessageScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    project?: Prisma.ProjectOmit;
    sourceFile?: Prisma.SourceFileOmit;
    dependency?: Prisma.DependencyOmit;
    analysisResult?: Prisma.AnalysisResultOmit;
    codeIntelligenceReport?: Prisma.CodeIntelligenceReportOmit;
    codeIntelligenceFinding?: Prisma.CodeIntelligenceFindingOmit;
    projectChatMessage?: Prisma.ProjectChatMessageOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
