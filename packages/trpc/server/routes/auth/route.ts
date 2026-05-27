import { publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import { authService } from "../../services/index"
import {createUserWithEmailPasswordInputModel, createUserWithEmailPasswordOutputModel, logInUserWithWmailPasswordInputModal, logInUserWithWmailPasswordOutputModel} from "./model"

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

export const authRouter = router({
 createUserWithEmailPassword: publicProcedure.meta({openapi: {
  method: "POST",
  path: getPath("/createUserWithEmailPassword"),
  tags: TAGS
 }}).input(createUserWithEmailPasswordInputModel).output(createUserWithEmailPasswordOutputModel).mutation( async ({ input }) => {
  const {fullName, email, password} = input;
  const { id } = await authService.createUserWithEmailPassword({
    fullName, email, password
  })
  return {
    id
  }
 }),

 logInUserWithWmailPassword: publicProcedure.meta({openapi: {
  method: "POST",
  path: getPath("/logInUserWithWmailPassword"),
  tags: TAGS
 }}).input(logInUserWithWmailPasswordInputModal).output(logInUserWithWmailPasswordOutputModel).mutation( async ({ input }) => {
  const {email, password} = input;
  const { id } = await authService.logInUserWithWmailPassword({
    email, password
  })

  return {
    id
  }
 })
});
