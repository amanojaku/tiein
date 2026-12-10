import { getUserName, getUserPosts  } from "@/lib/supabase/queries"
import Link from "next/link"
import UserTies from "../ties"
import UserLoops from "../loops"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

const ProfilePage = async ({ params }: { params: Promise<{ profileId: string }> }) => {
  const { profileId } = await params
  const [{ data }, currentUser, profileName] = await Promise.all([
    getUserPosts(profileId),
    getCurrentUser(),
    getUserName(profileId)
  ])

  const isAuthor: boolean = currentUser?.id === profileId
  let threadsTitle = isAuthor ? "All your threads" : `${profileName}'s threads`

  if (!data || data.length === 0) {
    threadsTitle = isAuthor ? "You haven't made a thread yet" : `${profileName} hasn't made a thread yet`
  }

  return (
    <div className="font-heading">
      <h1 className="text-4xl mb-8 mt-8">{threadsTitle}</h1>
      <div className="w-full flex flex-wrap">
        <div className={`w-full flex flex-wrap gap-8`}>
          {data && data.map(({ id, title, slug, image }) =>
            <Link className="basis-[calc(100%/2-32px/2)] md:basis-[calc(100%/3-32px*2/3)] flex flex-col border" key={id} href={`/${id}-${slug}`}>
              <div className="w-full aspect-square flex align-center justify-center overflow-hidden">
                {image && <img className=" w-full h-full object-contain" src={image} alt={title} />}</div>
            </Link>)}
        </div>
      </div>
      {isAuthor && <UserLoops id={profileId} userName={profileName} isAuthor={isAuthor} />}
      <UserTies id={profileId} userName={profileName} isAuthor={isAuthor} />
    </div>
  )
}

export default ProfilePage