import { getImageBucket } from "@/lib/r2/bucket";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const bucket = await getImageBucket()
  const object = await bucket.get(name)

  if (!object) return new Response("Image not found", { status: 404 })

  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set("etag", object.httpEtag)
  headers.set("Cache-Control", "public, max-age=31536000, immutable")
  return new Response(object.body, { headers })
}