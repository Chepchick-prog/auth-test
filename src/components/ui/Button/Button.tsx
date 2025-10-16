interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    variant: "basic" | 'icon'
}

import "./styles.css"

function Button({ className, variant, ...buttonProps }: ButtonProps) {
    return (
        <button className={`${variant}-btn ${className}`} {...buttonProps}/>
    )
}

export default Button;