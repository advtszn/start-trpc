import { createTRPCRouter, publicProcedure } from "../init.trpc";

export const configRouter = createTRPCRouter({
  get: publicProcedure.query(async ({ ctx: { headers } }) => {
    return { headers: Object.fromEntries(headers) };
  }),
});
