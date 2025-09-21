import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineDarkMode } from "react-icons/md";
const HeaderRight = ({changetheme}) => {
    return (
        <>
            <div className="header-right">
                <FaSearch className="search-icon" />
                <FaShoppingCart className="cart-icon" />
                <button onClick={()=>changetheme()}><MdOutlineDarkMode onClick={() => changetheme()} /></button>
                <button className="Signin-btn">Signin</button>
            </div>
        </>
    )
}
export default HeaderRight