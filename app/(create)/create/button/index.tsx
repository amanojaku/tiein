import Link from "next/link"

const CreatePostButton = () => {
  return (
      <Link title="Create thread" className="linkButton" href="/create"><img className="h-16 w-auto" src="/create.png" alt="create" /></Link>
  )
}

export default CreatePostButton