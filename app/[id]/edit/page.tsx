import { getLocations, getSinglePostToEdit } from "@/lib/supabase/queries"
import { redirect } from "next/navigation"
import EditForm from "./form"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

const EditPostPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const pageId = parseInt(id.split("-")[0])

  const [{ data }, currentUser, locations] = await Promise.all([
    getSinglePostToEdit(pageId),
    getCurrentUser(),
    getLocations()
  ])
  
  if (!currentUser || !data || currentUser.id !== data.author.id)
    redirect("/")

  return (
    <>
        <div className="w-full order-3 md:order-2 md:basis-17/23 md:py-4 md:mt-16
             md:bg-linear-to-r from-blue to-10% bg-faded-dark-blue from-10%">
          <EditForm initialValues={data} states={locations} slug={id} />
        </div>
    </>
  )
}

export default EditPostPage