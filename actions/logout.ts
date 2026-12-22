'use server'

import { getAuth } from "@/lib/auth/auth";
import { headers } from "next/headers"
import { redirect } from "next/navigation";

export const LogOutAction = async () => {

  const auth = await getAuth()
  await auth.api.signOut({ headers : await headers()})

  redirect("/")
}