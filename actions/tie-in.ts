'use server'
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { createClient } from "@/lib/supabase/serverClient"
import { revalidatePath } from "next/cache"

export const TieIn = async (post: number) => {
  const supabase = await createClient()
  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")

  await supabase
    .from("ties")
    .insert({ user_id: currentUser.id, post: post })
    .throwOnError()

  revalidatePath("/")
}

export const UnTie = async (post: number) => {
  const supabase = await createClient()
  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")

  await supabase
    .from("ties")
    .delete()
    .eq("user_id", currentUser.id)
    .eq("post", post)
    .throwOnError()

  revalidatePath("/")
}