'use server'
import { getDb } from "@/lib/d1/db"
import { PostSchema } from "./schemas"
import z from "zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { uploadImage } from "@/lib/supabase/upload-image"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

export const EditPost = async ({ postData, slug }: { postData: z.infer<typeof PostSchema>, slug: string }) => {
  const currentUser = await getCurrentUser()
  if (!currentUser) { throw new Error("Not authorised") }
  const parsedData = PostSchema.parse(postData)
  const postId = parseInt(slug.split("-")[0])

  const db = await getDb()
  const post = await db
    .prepare("SELECT image FROM posts WHERE id = ? AND author = ?")
    .bind(postId, currentUser.id)
    .first<{image: string | null}>()

  if (!post) throw new Error("Post doesn't exist!")

  const imageFile = parsedData.image?.get('image')
  let imageUrl: string | null | undefined

  if (typeof imageFile === "string")
    imageUrl = post.image
  else if (typeof imageFile !== "undefined") {
    if (!(imageFile instanceof File) && imageFile !== null) {
      throw new Error("Malformed Image file")
    }
    imageUrl = imageFile ? await uploadImage(imageFile) : null
  }

  await db
    .prepare(
      `UPDATE posts
      SET title =  ?, content = ?, image = ?, date = ?, time = ?, state = ?
      WHERE id = ? and author = ?`
    )
    .bind(
      parsedData.title,
      parsedData.content ?? null,
      imageUrl === undefined ? post.image : imageUrl,
      parsedData.date,
      parsedData.time,
      parsedData.state,
      postId,
      currentUser.id
    )
    .run()
    

  revalidatePath('/')
  redirect(`/${slug}`)
}