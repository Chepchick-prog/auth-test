import { useEffect, useState } from "react";
import Button from "../ui/Button/Button";
import { CodeInput } from "../ui/CodeInput/CodeInput";
import type { Stages } from "../../pages/types";

interface TwoFactorProps {
    onChange: (stage: Stages) => void
    onSubmit: (code: string) => void
    error: any
    isPending: boolean
    isTwoFactorExpired: boolean
    getNewTwoFactorCode: () => void
}

function TwoFactorStage({onChange, onSubmit, error, isPending, isTwoFactorExpired, getNewTwoFactorCode }: TwoFactorProps) {
    const [code, setCode] = useState<string[]>(['', '', '', '', '', ''])
    const [localError, setLocalError] = useState(error)

    const isCodeValid = code.every(digit => digit !== '')

    const handleCodeChange = (newCode: string[]) => {
        setCode(newCode)
        if(localError) {
            setLocalError(null)
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit(code.join(''))
    }

    useEffect(() => {
        if(error) {
            setLocalError(error)
        }
    }, [error])

    const handleNewTwoFactorCode = () => {
        setCode(['', '', '', '', '', ''])
        if(localError) {
            setLocalError(null)
        }
        getNewTwoFactorCode()
    }

    return (
        <div className="auth-component">
            <div className="info">
                <Button onClick={() => onChange('email_password')} variant="icon" className="icon-btn"><img src="img/ArrowLeftOutlined.svg" alt="icon.svg"/></Button>
                <img className="logo" src="img/LogoImage.png" alt="Logo" />
                <h3>Two-Factor Authentication</h3>
                <p>Enter the 6-digit code from the Google Authenticator app</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
                <CodeInput error={localError} code={code} onChange={handleCodeChange} codeLength={6}/>
                {isCodeValid && !isTwoFactorExpired && <Button disabled={isPending || localError} variant='basic'>Continue</Button>}
                {isTwoFactorExpired && <Button onClick={handleNewTwoFactorCode} variant='basic'>Get new</Button>}
            </form>
        </div>
    )
}

export default TwoFactorStage;