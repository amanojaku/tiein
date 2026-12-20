'use server'
import { createClient } from "@/lib/supabase/serverClient"
import { getDb }  from '@/lib/d1/db'
import { SignUpSchema } from "./schemas"
import z from "zod"

export const SignUp = async (userdata: z.infer<typeof SignUpSchema>) => {
  const supabase = await createClient()
  const parsedData = SignUpSchema.parse(userdata)

  const db = await getDb()
  const taken  = await db
    .prepare("SELECT 1 FROM users WHERE username = ?")
    .bind(parsedData.username)
    .first()

    if(taken) return {type: "username", message: "Choose another username"}
  const { data: { user }, error } = await supabase.auth.signUp({
    email: parsedData.email,
    password: parsedData.password,
    options: {
      data: {
        display_name: parsedData.username
      }
    }
  })

  if (!user) {
    return error?.message === "User already registered" ? {type: "email",  message: "Email already registered"} : {type: "username" ,message: error?.message}
  }

  if (user.email) {
    try {
      await db
        .prepare("INSERT INTO users (id, email, username, state) VALUES(?,  ?, ?, ?)")
        .bind(user.id, user.email, parsedData.username, parsedData.state)
        .run()
    } catch(error) {
      if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
        throw new Error("Username is taken, choose another!")
      }
      throw error
    }
  }
}