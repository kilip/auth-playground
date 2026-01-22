import type { Route } from "./+types/_index";
import { authClient } from "~/lib/auth.client";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const { data } = authClient.useSession();

  return (
    <div>
      <h1>Hello World</h1>
      {data && (
        <div>
          <h1>Welcome {data.user.name}</h1>
        </div>
      )}
    </div>
  );
}
