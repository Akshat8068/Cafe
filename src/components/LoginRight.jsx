import loginImg from '../assets/Login.jpg';
const LoginRight = () => {
    return (
        <>
            <div className="Login-right">
                <img className='Login-right-img' src={loginImg} alt="" />
                <div className='Login-right-overlay'></div>
            </div>
        </>
    )
}
export default LoginRight