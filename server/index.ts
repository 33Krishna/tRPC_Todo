import { publicProcedure, router } from './trpc.js';
import { z } from 'zod'
import { createHTTPServer } from '@trpc/server/adapters/standalone'

const todoInputType = z.object({
    title: z.string(),
    description: z.string(),
})

const appRouter = router({
    createTodo: publicProcedure
        .input(todoInputType)
        .mutation(async (opts) => {
            console.log(opts.ctx.username)
            const title = opts.input.title
            const description = opts.input.description
            // Do database stuff here

            return {
                id: "1",
            }
        }),
    signUp: publicProcedure
        .input(z.object({
            email: z.string(),
            password: z.string(),
        }))
        .mutation(async (opts) => {
            // Context
            const username = opts.ctx.username;
            // Check username exist validation here
            let email = opts.input.email;
            let password = opts.input.password;
            // Validations here
            // Do database stuff here
            // Do JWT here
            let token = '1234'
            return {
                token
            }
        })
});

const server = createHTTPServer({
    router: appRouter,
    createContext(opts) {
        let authHeader = opts.req.headers["authorization"];
        console.log(authHeader);
        // JWT verify here
        return {
            username: "123455"
        }
    }
});

server.listen(3000);

export type AppRouter = typeof appRouter;