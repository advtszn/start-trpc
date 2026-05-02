import { QueryClient } from "@tanstack/react-query";
import { createTRPCClient, httpBatchStreamLink } from "@trpc/client";
import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import superjson from "superjson";
import { TRPCProvider } from "~/lib/trpc/react.trpc";
import type { IRootRouteContext } from "~/routes/__root";
import type { AppRouter } from "~/server/api/trpc/router.trpc";

function getUrl() {
	const base = (() => {
		if (typeof window !== "undefined") return "";

		return `http://localhost:${process.env.PORT ?? 3000}`;
	})();

	return `${base}/api/trpc`;
}

const queryClient = new QueryClient({
	defaultOptions: {
		queries: { staleTime: 30_000 },
		hydrate: { deserializeData: superjson.deserialize },
		dehydrate: { serializeData: superjson.serialize },
	},
});

export const trpcClient = createTRPCClient<AppRouter>({
	links: [
		httpBatchStreamLink({
			transformer: superjson,
			url: getUrl(),
		}),
	],
});
trpcClient.config.get.query()
const api = createTRPCOptionsProxy<AppRouter>({
	client: trpcClient,
	queryClient,
});

export function createRootRouteContext(): IRootRouteContext {
	return { queryClient, api };
}

export function TRPCReactProvider({
	children,
}: {
	children: Readonly<React.ReactNode>;
}) {
	return (
		<TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
			{children}
		</TRPCProvider>
	);
}
