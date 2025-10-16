import { useEffect, useState } from "react"
import type { Data, Stages } from "../pages/types"
import { useEmailPassword } from "./useEmailPassword"
import { useTwoFactor } from "./useTwoFactor"

let twoFactorExpiredTimer: number | null = null

export const useAuthFlow = () => {
    const [stage, setStage] = useState<Stages>('email_password')
    const [isTwoFactorExpired, setIsTwoFactorExpired] = useState(false)
    const [twoFactorError, setTwoFactorError] = useState<any>(null)

    const { mutateAsync: mutateEmailPasswordAsync, error: emailPasswordError, isPending: isEmailPasswordPending } = useEmailPassword()

    const handleEmailPasswordSubmit = async ({email, password}: Data) => {
        try {
            const response = await mutateEmailPasswordAsync({email, password})

            if (response.requires2fa) {
                setStage('two_factor')
            } else {
                setStage('success')
            }
        } catch (err) {
            console.log(err)
        }
    }
    const { mutateAsync: mutateTwoFactorAsync, isPending: isTwoFactorPending } = useTwoFactor()

    const handleTwoFactorSubmit = async (code: string) => {
        try {
            const response = await mutateTwoFactorAsync({code})

            if (response.isSuccess) {
                setStage('success')
            }
        } catch(err: any) {
            setTwoFactorError(err)
        }

    }

    const getNewTwoFactorCode = () => {
        setIsTwoFactorExpired(false)
        
        setTwoFactorError(null)
    }

    const backFirstStage = (stage: Stages) => {
        setStage(stage)
    }

    useEffect(() => {
        if (stage === 'two_factor') {
            if (twoFactorExpiredTimer) {
                clearTimeout(twoFactorExpiredTimer)
            }

            twoFactorExpiredTimer = setTimeout(() => {
                setIsTwoFactorExpired(true)
            }, 10_000)
        }
    }, [stage, isTwoFactorPending])

    return { stage, backFirstStage, emailPasswordError, isEmailPasswordPending, handleEmailPasswordSubmit, handleTwoFactorSubmit, twoFactorError, isTwoFactorPending, isTwoFactorExpired, getNewTwoFactorCode }
}