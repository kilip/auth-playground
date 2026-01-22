import { auth } from "~/lib/auth.server";
import type { Route } from "./+types/_index";
import { authClient } from "~/lib/auth.client";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    throw redirect("/login");
  }
  return {
    ...session,
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { user } = loaderData;
  return (
    <div>
      <h1>Welcome {user?.name}</h1>
    </div>
  );
}
