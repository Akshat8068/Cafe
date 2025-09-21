const LoginForm = () => {
    return (
        <form className="Login-form-space">
            <div>
                <label class="Login-form-label">Email Address</label>
                <input type="email" class="Login-input-field" placeholder="Enter your Email" />
            </div>
            <div>
                <label class="Login-form-label">Password</label>
                <input type="password" class="Login-input-field" placeholder="Enter your Password" />
            </div>
            <div className="flex">
                <label className='forget-label'>
                    <input type="checkbox" className='Remember-checkbox' />
                    <span className='Remember'>Remember Me</span>
                </label>
                <a href="#" className="forget-link">Forgot password?</a>
            </div>
            <button className='Login-btn'>Login</button>
        </form>
    )
}
export default LoginForm