'use server'
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { createClient } from "@/lib/supabase/serverClient"
import { revalidatePath } from "next/cache"

export const DeleteComment = async (commentId: number) => {
  const supabase = await createClient()

  const currentUser = await getCurrentUser()
  if (!currentUser) throw new Error("Unauthorised")
  const {data: comment} = await supabase.from("comments").select("author, post(author)").eq("id", commentId).single()

  if (!comment || (currentUser.id !== comment.author && currentUser.id !== comment.post.author)) {
    throw new Error("Unauthorised")
  }
  await supabase.from('comments').delete().eq("id", commentId).throwOnError()

  revalidatePath("/")
}