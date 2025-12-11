import { createTRPCClient, httpBatchLink } from '@trpc/client';
const trpc = createTRPCClient({
    links: [
        httpBatchLink({
            url: 'http://localhost:3000',
            async headers() {
                return {
                    // In real, need to get token from localStorage
                    Authorization: "Bearer 123455"
                };
            }
        }),
    ],
});
async function main() {
    let response = await trpc.createTodo.mutate({
        title: 'Go to Gym',
        description: 'Hit the Gym'
    });
    console.log(response);
}
main();
//# sourceMappingURL=index.js.map