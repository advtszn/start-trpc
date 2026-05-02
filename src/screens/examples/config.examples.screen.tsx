import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "~/lib/trpc/react.trpc";

export default function ConfigExamplesScreen() {
  const api = useTRPC();

  const { data: config } = useQuery(api.config.get.queryOptions());

  return (
    <main>
      <h1>this is making a request to /api/trpc/config.get</h1>
      <code>{JSON.stringify(config, null, 2)}</code>
    </main>
  );
}
