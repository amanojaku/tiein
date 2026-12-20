'use server'
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getDb } from "@/lib/d1/db"
import { revalidatePath } from "next/cache"

export const TieIn = async (post: number) => {

  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")

  const db = await getDb()
    await db
    .prepare(
      "INSERT INTO ties(user_id, post) VALUES (?, ?)"
    )
    .bind(currentUser.id, post)
    .run()

  revalidatePath("/")
}

export const UnTie = async (post: number) => {

  const currentUser = await getCurrentUser()
  if (!currentUser)
    throw new Error("Unauthorised")
   const db = await getDb()
  await db
    .prepare("DELETE FROM ties WHERE user_id = ? AND post = ?")
    .bind(currentUser.id, post)
    .run()

  revalidatePath("/")
}