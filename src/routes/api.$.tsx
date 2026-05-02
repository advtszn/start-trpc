import { trpcServer } from "@hono/trpc-server";
import { createFileRoute } from "@tanstack/react-router";
import { Hono } from "hono";
import { auth } from "~/lib/auth/server.auth";
import { createTRPCContext } from "~/server/api/trpc/context.trpc";
import { appRouter } from "~/server/api/trpc/router.trpc";

const app = new Hono().basePath("/api");

app.use(
  "/trpc/*",
  trpcServer({
    endpoint: "/api/trpc",
    router: appRouter,
    createContext: createTRPCContext,
  }),
);

app.on(["POST", "GET"], "/auth/*", (c) => auth.handler(c.req.raw));

const handler = ({ request }: { request: Request }) => app.fetch(request);

export const Route = createFileRoute("/api/$")({
  server: {
    handlers: {
      GET: handler,
      POST: handler,
    },
  },
});
