import { FaPlay } from "react-icons/fa";

const HeroLeft = () => {
    return (
        <>
            <div className="Hero-Left">
                <h1 className="Hero-heading">
                    Savor Every Bite <br></br>
                    With Our  
                     <span className="Hero-heading-span">
                          Handcrafted Burgers
                    </span>
                </h1>
                <p className="Hero-subheading">
                    Fresh Ingredients, Bold Flavors <br></br>
                    Crafted Just for You
                </p>
                <div className="Hero-buttons">
                    <button className="explore-btn">Explore Menu</button>
                    <button className="play-video-btn">
                        <FaPlay />
                        Watch Video
                    </button>
                </div>
            </div>
        </>
    )
}
export default HeroLeft