'use server'
import { CommentSchema } from "./schemas"
import z from "zod"
import { revalidatePath } from "next/cache"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getDb } from "@/lib/d1/db"

export const AddComment = async ({content, parentId, postId}: {content: z.infer<typeof CommentSchema>, parentId: number | null, postId: number}) => {
  
  const currentUser = await getCurrentUser()
  if (!currentUser) throw new Error("Unauthorised")
  const parsedContent = CommentSchema.parse(content)

  const db = await getDb()
  await db.prepare(
    "INSERT INTO comments(author, parent, post, content) VALUES ( ?, ?, ?, ?)"
  )
  .bind(currentUser.id, parentId, postId, parsedContent.content)
  .run()

  revalidatePath("/")
}