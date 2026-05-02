import { createFileRoute } from "@tanstack/react-router";
import ConfigExamplesScreen from "~/screens/examples/config.examples.screen";

export const Route = createFileRoute("/examples/user")({
  loader: async ({ context: { queryClient, api } }) => {
    await queryClient.prefetchQuery(api.user.all.queryOptions());
  },
  component: ConfigExamplesScreen,
});
