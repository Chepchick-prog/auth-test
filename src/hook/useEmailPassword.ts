import { useMutation, useQueryClient } from "@tanstack/react-query"
import { authApi } from "../api/authApi";

export interface EmailPasswordRequest {
    email: string,
    password: string,
}

export interface EmailPasswordResponse {
    isSuccess: boolean,
    requires2fa: boolean,
    sessionId?: string,
}

export const useEmailPassword = () => {
    const queryClient = useQueryClient()

    return useMutation<
        EmailPasswordResponse, 
        Error,
        EmailPasswordRequest
    >({
        mutationFn: async (credentials: EmailPasswordRequest) => {
            const response = await authApi.initiateAuth(credentials.email, credentials.password);
            return response
        },

        onSuccess: (data: EmailPasswordResponse) => {
            console.log('Email/password verified, session:', data.isSuccess);

            if (data.requires2fa) {
                queryClient.setQueryData(['auth-session'], data.sessionId)
            }
        },

        onError: (error: any) => {
            console.error('Email/password auth failed:', error);
        },

        onMutate: (variables: EmailPasswordRequest) => {
            console.log('Starting auth for:', variables.email);
        },

        retry: (failureCount, error: any) => {
            // Не повторяем при клиентских ошибках (4xx)
            if (error?.status >= 400 && error?.status < 500) {
                return false;
            }
            // Повторяем только серверные ошибки, максимум 2 раза
            return failureCount < 2;
        },
    });
}