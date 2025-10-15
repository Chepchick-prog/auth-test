import { useMutation } from "@tanstack/react-query"
import { authApi } from "../api/authApi"
import type { TwoFactorRequest, TwoFactorResponse } from "../pages/types"

export const useTwoFactor = () => {
    return useMutation<
        TwoFactorResponse, 
        Error, 
        TwoFactorRequest
    >({
        mutationFn: async (code: TwoFactorRequest) => {
            const response = await authApi.verify2fa(code)
            return response
        },

        onSuccess: (data: TwoFactorResponse) => {
            console.log('2FA verified, session:', data.sessionId)
        },

        onError: (error: any) => {
            console.error('2FA verification failed:', error)
        },
        
        onMutate: (variables: TwoFactorRequest) => {
            console.log('Starting 2FA verification for:', variables.code)
        },

        retry: (failureCount, error: any) => {
            // Не повторяем при клиентских ошибках (4xx)
            if (error?.status >= 400 && error?.status < 500) {
                return false;
            }
            // Повторяем только серверные ошибки, максимум 2 раза
            return failureCount < 2;
        },
    })
}