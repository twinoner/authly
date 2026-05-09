import { jwtClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

const URL = `${process.env.NEXT_PUBLIC_HOST || "http://localhost"}:${process.env.NEXT_PUBLIC_PORT || 3000}`
export const authClient = createAuthClient({
  baseURL: URL,
  plugins: [jwtClient()],
})

export default authClient
