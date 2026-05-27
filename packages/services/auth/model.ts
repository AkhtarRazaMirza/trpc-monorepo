import { z } from "zod";

export const createUserWithEmailPasswordInput = z.object({
    fullName: z.string().describe("full name of the user"),
    email: z.string().email().describe("email of the user"),
    password: z.string().describe("password of the user")
})
export type CreateUserWithEmailPasswordInput = z.infer<typeof createUserWithEmailPasswordInput>

export const logInUserWithWmailPasswordInput = z.object({
    email: z.string().email(),
    password: z.string()
})
export type LogInUserWithWmailPasswordInput = z.infer<typeof logInUserWithWmailPasswordInput>