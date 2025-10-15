import type { EmailPasswordResponse } from "../hook/useEmailPassword";
import type { TwoFactorRequest, TwoFactorResponse } from "../pages/types";

export const authApi = {
  initiateAuth: async (email: string, password: string): Promise<EmailPasswordResponse> => {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Тестовые сценарии
    if (email === '401@test.com') {
      const error: any = new Error('Invalid credentials');
      error.status = 401;
      throw error;
    }

    if (email === '429@test.com') {
      const error: any = new Error('Rate limit exceeded');
      error.status = 429;
      throw error;
    }

    if (email === '500@test.com') {
      const error: any = new Error('Server error');
      error.status = 500;
      throw error;
    }

    // Успешный ответ
    return {
      isSuccess: true,
      requires2fa: true
    };
  },

  verify2fa: async (code: TwoFactorRequest): Promise<TwoFactorResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (code.code !== '131311') {
      const error: any = new Error('Invalid code');
      error.status = 401;
      throw error;
    }

    return {
      isSuccess: true,
      sessionId: `mock-session-${Date.now()}`
    }
  }
};