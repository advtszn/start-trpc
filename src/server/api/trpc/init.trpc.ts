import { initTRPC } from "@trpc/server";
import superjson from "superjson";
import type { ITRPCContext } from "./context.trpc";

const t = initTRPC.context<ITRPCContext>().create({ transformer: superjson });

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;
