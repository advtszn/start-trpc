import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { QueryClient } from "@tanstack/react-query";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import superjson from "superjson";
import {
	createRootRouteContext,
	TRPCReactProvider,
} from "./providers/trpc.provider";
import type React from "react";

export function getRouter() {
	const context = createRootRouteContext();
	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		context,
		Wrap: ({ children }: { children: Readonly<React.ReactNode> }) => (
			<TRPCReactProvider>{children}</TRPCReactProvider>
		),
	});

	setupRouterSsrQueryIntegration({ queryClient: context.queryClient, router });

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
