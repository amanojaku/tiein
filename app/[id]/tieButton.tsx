'use client'
import { TieIn, UnTie } from "@/actions/tie-in";
import { useState } from "react";

const TieButton = ({ post, tiedIn }: { post: number, tiedIn: boolean }) => {
  const [tieIn, setTieIn] = useState<boolean>(tiedIn)

  const handleClick = async () => {
    const newState = !tieIn
    const actionToCall = newState ? TieIn : UnTie
    setTieIn(newState)

    try {
      await actionToCall(post)
    } catch {
      setTieIn(!newState)
    }
  }

  return (
    <div className="postLink" onClick={handleClick}>
      {tieIn ? "Untie" : "Tie In"}
    </div>
  )
}

export default TieButton