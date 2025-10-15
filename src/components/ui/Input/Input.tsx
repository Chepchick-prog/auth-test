import type { FC } from "react";
import { useInputFocus } from "../../../hook/useInputFocus";

import './styles.css'

interface InputProps extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {
    iconSlot?: React.ReactNode;
}

const Input: FC<InputProps> = ({ iconSlot, ...inputProps }) => {
    const { isActive, handleFocus, handleBlur } = useInputFocus()

    return (
        <div className={`input-component ${isActive ? 'input-component--active' : ''}`}>
            {iconSlot}
            <input {...inputProps} onFocus={handleFocus} onBlur={handleBlur} />
        </div>
    )
}

export default Input;