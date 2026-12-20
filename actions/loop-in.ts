'use server'
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getDb } from "@/lib/d1/db"
import { revalidatePath } from "next/cache"

export const LoopIn = async (post: number) => {

  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")
  const db = await getDb()
  await db.prepare(
    "INSERT INTO loops(user_id, post) VALUES(?, ?)"
  )
  .bind(currentUser.id, post)
  .run()

  revalidatePath("/")
}

export const UnLoop = async (post: number) => {
  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")
  const db = await getDb()
  await db
    .prepare("DELETE FROM loops WHERE user_id = ? AND post = ?")
    .bind(currentUser.id, post)
    .run()

  revalidatePath("/")
}