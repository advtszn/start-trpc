import { createFileRoute } from "@tanstack/react-router";
import ConfigExamplesScreen from "~/screens/examples/config.examples.screen";

export const Route = createFileRoute("/examples/config")({
	loader: async ({ context: { queryClient, api } }) => {
		await queryClient.prefetchQuery(api.config.get.queryOptions());
	},
	component: ConfigExamplesScreen,
});
