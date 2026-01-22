import { auth } from "~/lib/auth.server";

async function genBasicUser() {
  try {
    await auth.api.createUser({
      body: {
        email: "me@itstoni.com",
        name: "Anthonius Munthi",
        password: "testing",
        role: "admin",
      },
    });
  } catch (e) {
    console.log(e);
  }
}

await genBasicUser();
