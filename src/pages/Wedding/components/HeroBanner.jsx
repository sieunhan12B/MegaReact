import { Link } from 'react-router-dom';
import standSlider from '../assets/img/stand-slider.jpg';
const HeroBanner = () => {
  return <section id="slider-sec" className="slide-area" style={{
    background: `url("${standSlider}")`,
    backgroundSize: 'cover'
  }}>
      <div className="overlay text-center d-flex justify-content-center align-items-center">
        <div className="slide-contain">
          <h4>Standalone Page</h4>
          <div className="crumbs">
            <nav aria-label="breadcrumb" className="breadcrumb-items">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link to="/wedding">Home</Link></li>
                <li className="breadcrumb-item"><Link to="/wedding/standalone">Standalone Page</Link></li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroBanner;