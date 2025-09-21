import LoginForm from "./LoginForm"

const LoginLeft = () => {
    return (
        <>
            <div className="Login-left">
                <div className='Login-headings'>
                    <h2 className='Login-title'>Welcome Back!</h2>
                    <p className='Login-paragrph'>Login to Track Your Order and Taste Delicous Spicy Dishes</p>
                </div>
                <LoginForm/>
                <p className='Login-footer'>
                    Don't have an Account ?
                    <a href="#" className="Signup-link">
                        Sign up now
                    </a>
                </p>
            </div>
        </>
    )
}
export default LoginLeft