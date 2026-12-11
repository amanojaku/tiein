'use client'

import type { HomePostType } from "@/lib/supabase/queries";
import { useState } from "react";
import StateSelectOption from "../StateSelect";
import { CaretDownIcon } from "@phosphor-icons/react";
import { StateType } from "@/utils/types";
import Post from "./Post";

const HomePosts = ({ posts, states, userLocation }: { userLocation: number | null, posts: HomePostType | null, states: StateType[] }) => {
  const [location, setLocation] = useState<number | null>(userLocation)
  const [openStates, setOpenStates] = useState<boolean>(false)

  const setStateOption = (id: number | null) => {
    setLocation(id)
    setOpenStates(false)
  }

  const locationName = states.find(state => state.id === location)?.location ?? "Every Where"
  const locationPosts = location ? posts?.filter(post => post.state === location) : posts

  return (
    <div className="w-full flex flex-wrap">
      <div className="basis-full flex flex-col relative justify-start md:flex-row md:justify-center">
        <div className="relative md:p-8">
          <div onClick={() => setOpenStates(!openStates)} className="flex pl-4 gap-4 cursor-pointer font-heading md:text-4xl">Loose Threads in {locationName} <CaretDownIcon className={`${openStates ? "rotate-180" : "rotate-0"} transition`} size={32} /></div>
          <div className={`${openStates ? "block" : "hidden"} absolute right-0 box-border overflow-hidden bg-dark-blue p-8 text-2xl font-heading leading-12`}><StateSelectOption id={null} optionName="Every Where" updateFunction={setStateOption} />
            {states.map(state => <StateSelectOption key={state.id} id={state.id} optionName={state.location} updateFunction={setStateOption} />)}
          </div>
        </div>
      </div>
      <div className="flex p-4 justify-start gap-8 flex-wrap my-4">
        {locationPosts?.map(post => <Post key={post.id} {...post} />)}
      </div>
    </div>
  )
}

export default HomePosts