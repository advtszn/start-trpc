import { betterAuth } from "better-auth";
import { dash } from "@better-auth/infra";

export const auth = betterAuth({
  emailAndPassword: { enabled: true },
  baseURL: process.env.VITE_BASE_URL,
  plugins: [dash()],
});
