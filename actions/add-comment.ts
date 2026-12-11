'use server'
import { createClient } from "@/lib/supabase/serverClient"
import { CommentSchema } from "./schemas"
import z from "zod"
import { revalidatePath } from "next/cache"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

export const AddComment = async ({content, parentId, postId}: {content: z.infer<typeof CommentSchema>, parentId: number | null, postId: number}) => {
  const supabase  = await createClient()
  const currentUser = await getCurrentUser()

  if (!currentUser) throw new Error("Unauthorised")
  const parsedContent = CommentSchema.parse(content)

  const { error } = await supabase.from('comments').insert({author: currentUser.id, parent: parentId, post: postId, content: parsedContent.content})
  if (error) throw error

  revalidatePath("/")
}