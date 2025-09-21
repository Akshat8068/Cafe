import ResturantHeading from "./ResturantHeading"
import ResturantLocation from "./ResturantLocation"
import ResturantTime from "./ResturantTime"
import { FaDirections } from "react-icons/fa";
const Resturant = () => {
    return (
        <>
            <div className="Resturant-box">
                <div className="Resturant">
                    <ResturantHeading />
                    <ResturantLocation />
                    <ResturantTime />
                    <button className='Direction-btn'>
                        <FaDirections />
                        <span>Get Directions</span>
                    </button>
                </div>
            </div>
        </>
    )
}
export default Resturant