declare const appRouter: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {
        username?: string;
    };
    meta: object;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: false;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    createTodo: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            title: string;
            description: string;
        };
        output: {
            id: string;
        };
        meta: object;
    }>;
    signUp: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            email: string;
            password: string;
        };
        output: {
            token: string;
        };
        meta: object;
    }>;
}>>;
export type AppRouter = typeof appRouter;
export {};
//# sourceMappingURL=index.d.ts.map