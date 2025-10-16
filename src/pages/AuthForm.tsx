import EmailPasswordStage from "../components/form/EmailPasswordStage";
import TwoFactorStage from "../components/form/TwoFactorStage";
import { useAuthFlow } from "../hook/useAuthFlow";

function AuthForm() {
    const { stage, backFirstStage, emailPasswordError, isEmailPasswordPending, handleEmailPasswordSubmit, handleTwoFactorSubmit, twoFactorError, isTwoFactorPending, isTwoFactorExpired, getNewTwoFactorCode } = useAuthFlow()

    return (
        <>
            {stage === 'email_password' && (
                <EmailPasswordStage error={emailPasswordError} onSubmit={handleEmailPasswordSubmit} isPending={isEmailPasswordPending} />
            )}

            {stage === 'two_factor' && (
                <TwoFactorStage onChange={backFirstStage} onSubmit={handleTwoFactorSubmit} error={twoFactorError} isPending={isTwoFactorPending} isTwoFactorExpired={isTwoFactorExpired} getNewTwoFactorCode={getNewTwoFactorCode} />
            )}

            {stage === 'success' && (
                <h3>Success</h3>
            )}
        </>
    )
}

export default AuthForm;