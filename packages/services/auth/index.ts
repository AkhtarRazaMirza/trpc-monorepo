import { db } from "@repo/database";
import { usersTable } from "@repo/database/schema";
import { env } from "../env";
import { eq } from "drizzle-orm";
import { createHash, randomBytes } from "node:crypto"
import { createUserWithEmailPasswordInput, type LogInUserWithWmailPasswordInput, type CreateUserWithEmailPasswordInput } from "./model"
import { error } from "node:console";
class AuthService {
    private async getUserWithEmail(email: string) {
        const userExists = await db.select().from(usersTable).where(eq(usersTable.email, email));
        if (userExists.length === 0) {
            return null
        } else {
            return userExists[0]
        }
    }

    public async createUserWithEmailPassword(payload: CreateUserWithEmailPasswordInput) {
        const { fullName, email, password } = await createUserWithEmailPasswordInput.parseAsync(payload)

        const userexists = await this.getUserWithEmail(email)
        if (userexists) throw new Error("User with this email is allready exist");

        const solt = randomBytes(16).toString("hex");
        const hashPassword = createHash("sha256").update(password + solt).digest("hex")

        const user = await db.insert(usersTable).values({
            fullName,
            email,
            solt,
            password: hashPassword
        }).returning ({
            id: usersTable.id
        })
        if (!user || user.length === 0 || !user[0]?.id) throw new Error("User creation failed")
        
        return {
           id: user[0].id
        }
    }

    public async logInUserWithWmailPassword(payload: LogInUserWithWmailPasswordInput) {
        const {email, password} = payload;

        const user = await this.getUserWithEmail(email);
        if(!user) throw new Error("User with this email not not found");
        
        const newPassword = createHash("sha256").update(password + user.solt).digest("hex")
        const oldPassword = user.password

        if (newPassword === oldPassword) {
            return {
                id: user.id
            }
        } else {
            throw new Error("Encorrect email of password")
        }
    }
}

export default AuthService;
