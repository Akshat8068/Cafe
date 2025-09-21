import { FaRegClock } from "react-icons/fa";
const ResturantTime = () => {
    return (
        <>
            <div className="Resturant-times">
                <FaRegClock className='clock-icon' />
                <p className="Resturant-time">
                    10 AM to 11 PM
                </p>
            </div>
        </>
    )
}
export default ResturantTime