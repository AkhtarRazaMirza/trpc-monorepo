import { trpc } from "~/trpc/client";
export const useSignup = () => {
    const {
        mutateAsync: createUserWithEmailPasswordAsync,
        isPending,
        failureCount,
        isError,
        isIdle,
        isSuccess,
        status
    }
        = trpc.auth.createUserWithEmailPassword.useMutation()

    return {
        createUserWithEmailPasswordAsync,
        isPending,
        failureCount,
        isError,
        isIdle,
        isSuccess,
        status
    }
}

export const useLogin = () => {
    const {
        mutateAsync: logInUserWithWmailPasswordAsync,
        isPending,
        failureCount,
        isError,
        isIdle,
        isSuccess,
        status
    }
        = trpc.auth.logInUserWithWmailPassword.useMutation()

    return {
        logInUserWithWmailPasswordAsync,
        isPending,
        failureCount,
        isError,
        isIdle,
        isSuccess,
        status
    }
}