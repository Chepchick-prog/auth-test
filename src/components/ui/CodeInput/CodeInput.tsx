import { useRef, type FC } from "react";

import './styles.css'

interface CodeInputProps {
    code?: string[]
    codeLength: number
    onChange: (code: string[]) => void
    onComplete?: (code: string) => void
    error?: any
    isCodeValid?:any
}

export const CodeInput: FC<CodeInputProps> = ({ code = [], codeLength, onChange, onComplete, error }) => {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value

        const newCode = [...code]
        newCode[index] = value
        onChange(newCode)

        if (value && index < codeLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }

        if (value && index === codeLength - 1) {
            onComplete?.(newCode.join(''))
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    }

    return (
        <div className={`two-fa-content`}>
            <div className={`code-input`}>
                {code.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => { inputRefs.current[index] = el }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        onChange={(e) => handleChange(e, index)}
                        className={`digit ${error ? 'digit--error' : 'digit-focus'}`}
                    />))
                }
            </div>
            {error && <p className="error">{error.message}</p>}
        </div>
    )
}