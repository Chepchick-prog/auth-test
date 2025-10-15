import { useState } from "react"

export function useInputFocus() {
    const [isActive, setActive] = useState<boolean>(false)

    const handleFocus = () => setActive(true)
    const handleBlur = () => setActive(false)

    return {
        isActive,
        handleBlur,
        handleFocus,
    }
}