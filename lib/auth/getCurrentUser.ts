import { getAuth } from "@/lib/auth/auth"
import { headers } from "next/headers"
import { cache } from "react"
export type CurrentUser = { id: string }

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const auth = await getAuth()
  const session = await auth.api.getSession(  { headers: await headers() })
  if (!session) return null
  return {id: session.user.id}
})