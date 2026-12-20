'use server'
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getDb } from "@/lib/d1/db"
import { revalidatePath } from "next/cache"

export const DeleteComment = async (commentId: number) => {

  const currentUser = await getCurrentUser()
  if (!currentUser) throw new Error("Unauthorised")
  const db = await getDb()
  const comment = await db
    .prepare(
      `SELECT c.author, p.author AS post_author
      FROM comments c
      JOIN posts p ON p.id = c.post
      WHERE c.id = ?
      `
    )
    .bind(commentId)
    .first<{ author: string, post_author: string }>()

  if (!comment || (currentUser.id !== comment.author && currentUser.id !== comment.post_author)) {
    throw new Error("Unauthorised")
  }

  await db
  .prepare(
    `WITH RECURSIVE thread(id) AS (
    SELECT ? 
    UNION ALL
    SELECT c.id FROM comments c JOIN thread t ON c.parent = t.id)
    DELETE FROM comments WHERE id IN thread`
  )
  .bind(commentId)
  .run()

  revalidatePath("/")
}