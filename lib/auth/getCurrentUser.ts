import { createClient } from "@/lib/supabase/serverClient"
export type CurrentUser = { id: string }

export const getCurrentUser = async (): Promise<CurrentUser | null> => {
  const supabase = await createClient()
  const {data: {user}} = await supabase.auth.getUser()
  if (!user) return null
  return {id: user.id}
}