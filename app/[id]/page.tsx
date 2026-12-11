import { checkUserLoops, checkUserTies, getComments, getSinglePost } from "@/lib/supabase/queries"
import Link from "next/link"
import LoopButton from "./loopButton"
import TieButton from "./tieButton"
import DeleteButton from "./deleteButton"
import Comments from "@/components/Comments"
import { getCurrentUser } from "@/lib/auth/getCurrentUser"

const PostPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const pageId = parseInt(id.split("-")[0])
  const [{ data }, currentUser, comments] = await Promise.all([
    getSinglePost(pageId),
    getCurrentUser(),
    getComments(pageId)
  ])
  const { title, slug, image, content, author, state, date, time } = { ...data }

  const isAuthor = !!currentUser && currentUser.id === author?.id
  const [tiedIn, loopedIn] = currentUser ? await Promise.all([
    checkUserTies(currentUser.id, pageId),
    checkUserLoops(currentUser.id, pageId)
  ]) : [false, false]

  return (
    <div className="order-3 md:order-2 md:basis-17/23 md:py-4 md:mt-16
    md:bg-linear-to-r from-blue to-10% bg-faded-dark-blue from-10%">

      {data &&
        <div className="p-4 flex flex-wrap font-heading">
          <div className="gap-8 flex flex-wrap font-heading">
            <div className="aspect-2/3 md:basis-[calc(60%-32px)]">
              <img className="w-full h-full object-cover" src={image || '/tie-in-logo.gif'} alt={title} />
            </div>
            <div className="md:basis-[calc(40%-32px)] flex flex-col gap-8">
              <h1 className="text-6xl my-8">{title}</h1>
              <div className="flex flex-wrap grow justify-between">
                <div>{content}</div>
                <div className="flex flex-col gap-4 justify-end">
                  <h2 className="mt-4 md:mt-0 self-end">{currentUser ? <Link href={`/profile/${author?.id}`}>Shared by {author?.username}</Link> : <p>Shared by {author?.username}</p>}</h2>
                  {isAuthor &&
                    <div className="flex justify-between">
                      <Link href={`/${pageId}-${slug}/edit`} className="linkButton text-orange">Edit</Link>
                      <DeleteButton postId={pageId} />
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
          <div className="md:pl-[10%] mt-4 basis-[calc(50%-16px)]">
            {
              date && <div>
                <div>In {state?.location}</div>
                <div>On {date}</div>
                {time && <div>At {time}</div>}
              </div>
            }
          </div>
          {(currentUser && !isAuthor) &&
            <div className="w-full md:pl-[10%]">
              <div className="flex justify-between gap-4 my-4">
                <TieButton post={pageId} tiedIn={tiedIn} />
                <LoopButton post={pageId} loopedIn={loopedIn} />
              </div>
            </div>
          }
          <div className="md:pl-[10%] w-full">
            <Comments comments={comments} postId={pageId} isAuthor={isAuthor} userId={currentUser?.id ?? null} />
          </div>
        </div>
      }
    </div>
  )
}

export default PostPage