import {
	HeadContent,
	Scripts,
	createRootRoute,
	createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";

import globalsCss from "../styles/globals.css?url";
import type { QueryClient } from "@tanstack/react-query";
import type { TRPCOptionsProxy } from "@trpc/tanstack-react-query";
import type { AppRouter } from "~/server/api/trpc/router.trpc";

export interface IRootRouteContext {
	queryClient: QueryClient;
	api: TRPCOptionsProxy<AppRouter>;
}

export const Route = createRootRouteWithContext<IRootRouteContext>()({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "TanStack Start Starter",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: globalsCss,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: ({ routeId }) => <p>[{routeId}] Not found</p>,
	errorComponent: ({ error }) => <p>Something went wrong: {error.message}!</p>,
	pendingComponent: () => <p>Loading...</p>,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						{
							name: "Tanstack Query",
							render: <ReactQueryDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
