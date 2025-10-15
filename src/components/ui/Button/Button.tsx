interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> { }

import "./styles.css"

function Button({ className, type, ...buttonProps }: ButtonProps) {
    return (
        <button className={`${type}-btn ${className}`} {...buttonProps} />
    )
}

export default Button;