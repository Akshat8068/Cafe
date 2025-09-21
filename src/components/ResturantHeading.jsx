import { FaStar } from "react-icons/fa";
const ResturantHeading = () => {
    return (
        <>
            <div className="Resturant-title">
                <h3 className="Resturant-name">Downtown Burger Hub</h3>
                <div className="Ratings">
                    <span className="star-icon">4.8</span>
                    <FaStar />
                </div>
            </div>
        </>
    )
}
export default ResturantHeading