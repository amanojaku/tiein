'use server'

import { getAuth } from "@/lib/auth/auth"
import { APIError } from "better-auth/api"
import { headers } from "next/headers"
import { LogInSchema } from "./schemas"
import z from "zod"


export const LogIn = async (userdata: z.infer<typeof LogInSchema>) => {
  const auth = await getAuth()
  const parsedData = LogInSchema.parse(userdata)
  try {
    await auth.api.signInEmail({
      body: { email: parsedData.email, password: parsedData.password },
      headers: await headers()
    })
  } catch (error) {
    if (error instanceof APIError) return { error: error.message }
    throw error
  }

  return { error: null }
}

