import { getLocations, getUserLocation } from "@/lib/supabase/queries"
import CreatePostForm from "./form"
import CreatePageHeader from "./header"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

const CreatePostPage = async () => {
  const currentUser = await getCurrentUser()
  const homeState = !currentUser ? null : await getUserLocation(currentUser.id)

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