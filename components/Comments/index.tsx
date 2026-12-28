import { Comment } from "@/lib/d1/queries"
import { buildCommentTree } from "@/utils/comment-tree"
import NestedComment from "./nestedComments"
import AddComment from "./addComment"
import Link from "next/link"

const Comments = ({ comments, postId, isAuthor, userId }: { comments: Comment[], postId: number, isAuthor: boolean, userId: string | null }) => {
  const commentTree = buildCommentTree(comments) 

  return (
    <div className="w-full">
      <h2 className="subTitle my-8">{commentTree.length > 0 ? "See what people are saying" : "No one's talking. Start the conversation"}</h2>
      {commentTree.map(comment => <NestedComment isAuthor={isAuthor} userId={userId} key={comment.id} comment={comment} postId={postId} />)}
      {userId ? <AddComment postId={postId} parentId={null} closeReply={null} /> : <Link href="/login" className="block line link text-center">Log in to comment</Link>}
    </div>
  )
}

export default Comments