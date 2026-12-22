'use server'
import { getAuth } from "@/lib/auth/auth"
import { getDb } from '@/lib/d1/db'
import { APIError } from "better-auth/api"
import { headers } from "next/headers"
import { SignUpSchema } from "./schemas"
import z from "zod"

export const SignUp = async (userdata: z.infer<typeof SignUpSchema>) => {
  const parsedData = SignUpSchema.parse(userdata)

  const db = await getDb()
  const taken = await db
    .prepare("SELECT 1 FROM users WHERE username = ?")
    .bind(parsedData.username)
    .first()

  if (taken) return { type: "username", message: "Choose another username" }

  const auth = await getAuth()

  try {
    await auth.api.signUpEmail({
      body: {
        email: parsedData.email, password: parsedData.password,
        name: parsedData.username,
        state: parsedData.state
      },
      headers: await headers()
    })
  } catch (error) {
    if (error instanceof APIError) {
      if (error.body?.code?.startsWith("USER_ALREADY_EXISTS"))
        return { type: "email", message: "Email already exists" }

      return { type: "username", message: error.message }
    }
    throw error
  }
}