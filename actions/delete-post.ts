'use server'

import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { createClient } from "@/lib/supabase/serverClient"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export const DeleteAction = async (postId: number) => {
  const supabase = await createClient()
  const currentUser = await getCurrentUser()
  if (!currentUser) { throw new Error("Not authorised") }

  const {error} = await supabase.from("posts").delete().eq("id", postId).eq("author", currentUser.id)
  if (error) console.log(error)

  revalidatePath("/")
  redirect("/")
}