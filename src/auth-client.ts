import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const authClient = createAuthClient({
  baseURL: apiUrl,
  basePath: "/api/auth",
  plugins: [adminClient()],
  fetchOptions: {
    credentials: "include",
    cache: "no-store",
  },
});
