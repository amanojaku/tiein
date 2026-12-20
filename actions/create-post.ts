'use server'
import { getDb } from "@/lib/d1/db"
import { PostSchema } from "./schemas"
import z from "zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { slugify } from "@/utils/slugify"
import { uploadImage } from "@/lib/supabase/upload-image"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

export const CreatePost = async (userdata: z.infer<typeof PostSchema>) => {
   const currentUser = await getCurrentUser()
   if (!currentUser) { throw new Error("Not authorised") }

   const parsedData = PostSchema.parse(userdata)
   const slug = slugify(parsedData.title)
   const imageFile = parsedData.image?.get('image')
   if (!(imageFile instanceof File) && imageFile !== null && imageFile !== "undefined") {
      throw new Error("Malformed Image file")
   }

   const publicImageUrl = (imageFile && imageFile !== "undefined") ? await uploadImage(imageFile) : null

   const db = await getDb()
   const row = await db
     .prepare("INSERT INTO posts (author, title, content, image, slug, date, time, state) VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id")
   .bind(currentUser.id, parsedData.title,  parsedData.content ?? null, publicImageUrl, slug, parsedData.date, parsedData.time, parsedData.state)
   .first<{id: number}>()  
   
   if(!row) throw new Error("Cannot create post")

   revalidatePath('/')
   redirect(`/${row.id}-${slug}`)
}