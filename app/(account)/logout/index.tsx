'use client'

import { LogOutAction } from "@/actions/logout"

const LogOutButton = () => {
  return (
    <button className="linkButton cursor-pointer" title="Log Out" onClick={() => LogOutAction()}><img className="h-16 w-auto" alt="log out" src="/account/logout.png" /></button>
  )
}


export default LogOutButton