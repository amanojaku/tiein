'use server'
import { createClient } from "@/lib/supabase/serverClient"
import { PostSchema } from "./schemas"
import z from "zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { uploadImage } from "@/lib/supabase/upload-image"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

export const EditPost = async ({ postData, slug }: { postData: z.infer<typeof PostSchema>, slug: string }) => {
  const supabase = await createClient()
  const currentUser = await getCurrentUser()
  if (!currentUser) { throw new Error("Not authorised") }
  const parsedData = PostSchema.parse(postData)
  const postId = parseInt(slug.split("-")[0])

  const { data: post } = await supabase.from("posts").select("image").eq("id", postId).eq("author", currentUser.id).single()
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

  await supabase.from("posts")
    .update({ ...parsedData, image: imageUrl })
    .eq("id", postId)
    .eq("author", currentUser.id)
    .single()
    .throwOnError()

  revalidatePath('/')
  redirect(`/${slug}`)
}