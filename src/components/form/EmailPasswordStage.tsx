import { useState } from "react";
import Button from "../ui/Button/Button";
import type { Data } from "../../pages/types";
import Input from "../ui/Input/Input";

interface EmailPasswordProps {
    onSubmit: ({ email, password }: Data) => void
    error: any
    isPending: boolean
}

function EmailPasswordStage({ onSubmit, error, isPending }: EmailPasswordProps) {
    const [data, setData] = useState<Data>({ email: '', password: '' })

    function hangleDataChange(e: React.ChangeEvent<HTMLInputElement>) {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit(data)
    }

    return (
        <div className="auth-component">
            <div className="info">
                <img src="img/LogoImage.png" alt="logo.png" />
                <h3>Sign in to your account to continue</h3>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
                <Input type='email' name="email" placeholder="Email" iconSlot={<img src="img/UserOutlined.svg" alt="user.svg" />} value={data.email} onChange={hangleDataChange} />
                <Input type='password' name="password" placeholder="Password" iconSlot={<img src="img/LockOutlined.svg" alt="lock.svg" />} value={data.password} onChange={hangleDataChange} />
                <Button disabled={isPending || !data.email || !data.password} variant='basic'>Log in</Button>
            </form>
            {error && <p className="error">{error.message}</p>}
        </div>
    )
}

export default EmailPasswordStage;