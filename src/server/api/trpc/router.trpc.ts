import { createTRPCRouter } from "./init.trpc";
import { configRouter } from "./routers/config.router.trpc";
import { userRouter } from "./routers/user.router.trpc";

export const appRouter = createTRPCRouter({
	user: userRouter,
	config: configRouter,
});

export type AppRouter = typeof appRouter;
