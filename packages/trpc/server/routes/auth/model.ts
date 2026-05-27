import { z } from "zod"

export const createUserWithEmailPasswordInputModel = z.object({
    fullName: z.string(),
    email: z.string().email(),
    password: z.string()
})

export const createUserWithEmailPasswordOutputModel = z.object({
    id: z.string()
})

export const logInUserWithWmailPasswordInputModal = z.object({
    email: z.string().email(),
    password: z.string()
})

export const logInUserWithWmailPasswordOutputModel = z.object({
    id: z.string()
})