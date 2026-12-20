'use server'

import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getDb } from "@/lib/d1/db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export const DeleteAction = async (postId: number) => {
  const currentUser = await getCurrentUser()
  if (!currentUser) { throw new Error("Not authorised") }

  const db = await getDb()
  const post = await db
    .prepare(`SELECT id from posts WHERE id = ? AND author = ?`)
    .bind(postId, currentUser.id)
    .first()

  if(!post) throw new Error("Not authorised")
  
    await db.batch([
      db.prepare("DELETE from comments WHERE post = ?").bind(postId),
      db.prepare("DELETE from ties WHERE post = ?").bind(postId),
      db.prepare("DELETE from loops WHERE post = ?").bind(postId),
      db.prepare("DELETE from posts WHERE id = ? AND author = ?").bind(postId,currentUser.id)
    ])

  revalidatePath("/")
  redirect("/")
}