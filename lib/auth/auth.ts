import {  betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { cache } from "react"
import{ getDb } from "@/lib/d1/db"
import { hashPassword, verifyPassword } from "better-auth/crypto"
import { compare } from "bcryptjs"

export const getAuth= cache(async () => 
  betterAuth({
    database: await getDb(),

    user: {
      modelName: "users",
      fields: {
        name: "username",
        emailVerified: "email_verified",
        createdAt: "created_at",
        updatedAt: "updated_at"
      },
      additionalFields: {
          state: {type: "number", required: true,
            input: true }
      }
    },

    emailAndPassword: {
      enabled: true,
      password: {
        hash: hashPassword,
        verify: async ({ hash, password }) => hash.startsWith("$2") ? compare(password, hash) : verifyPassword({ hash, password })
      }
    },

    plugins: [nextCookies()]
  })
)