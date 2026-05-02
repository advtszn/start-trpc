import type { Context } from "hono";

export interface ITRPCContext extends Record<string, unknown> {
	headers: Headers;
}

export const createTRPCContext = async (
	_: unknown,
	ctx: Context,
): Promise<ITRPCContext> => {
	return { headers: ctx.req.raw.headers };
};
