export type Data = { email: string, password: string }
export type Stages = 'email_password' | 'two_factor' | 'success'


export interface TwoFactorRequest {
    code: string,
}

export interface TwoFactorResponse {
    isSuccess: boolean,
    sessionId?: string,
}
