import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "~/lib/trpc/react.trpc";

export default function UserExamplesScreen() {
  const api = useTRPC();

  const { data: users } = useQuery(api.user.all.queryOptions());

  return (
    <main>
      <h1>this is making a request to /api/trpc/user.all</h1>
      <code>{JSON.stringify(users, null, 2)}</code>
    </main>
  );
}
