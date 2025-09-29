import { Link } from "react-router-dom";
import sliderEle1 from "../assets/img/slider-ele1.png";
import sliderEle3 from "../assets/img/slider-ele3.png";
const RestaurantListingHero = () => {
  return <section className="secondary-pages-banner cursor-light bg-1" id="main-banner">
      <img src={sliderEle3} className="secondary-item1" />
      <img src={sliderEle1} className="secondary-item2" />
      <div className="banner-content text-center">
        <div className="heading-area">
          <h4 className="heading">Browse Our Food</h4>
          <div className="crumbs">
            <nav aria-label="breadcrumb" className="breadcrumb-items">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link to="/food-delivery" className="link">Home</Link></li>
                <li className="breadcrumb-item"><Link to="/food-delivery/accounts" className="link">Restaurant Listing</Link></li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>;
};
export default RestaurantListingHero;