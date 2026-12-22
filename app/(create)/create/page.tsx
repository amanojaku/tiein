import { redirect } from "next/navigation"
import CreatePostForm from "./form"
import CreatePageHeader from "./header"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"
import { getLocations, getUserLocation } from "@/lib/d1/queries"
const CreatePostPage = async () => {
  const currentUser = await getCurrentUser()
  if(!currentUser) redirect("/signup")
  const homeState = await getUserLocation(currentUser.id)

  const locations = await getLocations()
  return (
    <>
      <CreatePageHeader />
      <img className="absolute top-0 -z-10 h-auto w-full" src="/backgrounds/create-bg.png" />

      <div className="p-4">
        <CreatePostForm states={locations} homeState={homeState} />
      </div>
    </>
  )
}

export default CreatePostPage