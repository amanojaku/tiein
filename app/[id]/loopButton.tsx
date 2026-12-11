'use client'
import { LoopIn, UnLoop } from "@/actions/loop-in";
import { useState } from "react";

const LoopButton = ({ post, loopedIn }: { post: number, loopedIn: boolean }) => {
  const [loop, setLoop] = useState<boolean>(loopedIn)
  const handleClick = async () => {
    const newState = !loop
    const actionToCall = newState ? LoopIn : UnLoop
    setLoop(newState)

    try {
      await actionToCall(post)
    } catch {
      setLoop(!newState)
    }
  }

  return (
    <div className="postLink h-16 flex justify-center" onClick={handleClick}>
      <img className="h-full w-auto" src={loop ? "account/loop-inactive.png" : "account/loop-active.png"} alt={loop ? "Loop in" : "Unloop"} />
    </div>
  )
}

export default LoopButton