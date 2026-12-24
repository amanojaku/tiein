import { getImageBucket } from "./bucket"

export const uploadImage = async (image: File): Promise<string> => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/avif", "image/heic", "image/heif"]
if (!allowedTypes.includes(image.type)) throw new Error("Only JPEG, PNG, GIF, WebP, AVIF or HEIC images can be uploaded")
  const dot = image.name.lastIndexOf(".")
  const base = dot > 0 ? image.name.slice(0, dot) : image.name
const extension = dot > 0 ? image.name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") || "img" : "img"
  const safeBase = base.replace(/[^\w-]+/g, "-").slice(0, 50) || "image"

  const key = `${safeBase}-${crypto.randomUUID()}.${extension}`

  const bucket = await getImageBucket()
  await bucket.put(key, await image.arrayBuffer(), {
    httpMetadata: { contentType: image.type },
  })

  return `/postimages/${key}`
}