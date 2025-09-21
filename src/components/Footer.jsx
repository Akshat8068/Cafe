import FooterLinks from "./FooterLinks"
import { CiLocationOn } from "react-icons/ci"
import { FaFacebookF } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaTwitter } from "react-icons/fa"
import logoimg from '../assets/Logo.png'
const Footer = () => {
    return (
        <div className='Footer flex'>
                  <div className='Solgan'>
                    <div><img src={logoimg} className="logo" alt="" /></div>
                  </div>
                 <FooterLinks/>
                  <div className='Footer-address'>
                    <h3>Conact Info</h3>
                    <div className='Footer-adress-location flex'>
                      <CiLocationOn />
                      <p>123 Vijay Nagar Indore</p>
                    </div>
                    <div className='Footer-address-socialmedia flex'>
                      <FaFacebookF />
                      <FaInstagram />
                      <FaTwitter />
                    </div>
                  </div>
                </div>
    )
}
export default Footer