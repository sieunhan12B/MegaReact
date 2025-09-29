import { useEffect } from 'react';
import '../assets/css/loader.css';
import SnowFlakes from './SnowFlakes';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $(".loader").fadeOut(800);
    }, 1000);
  }, []);
  return <div className="loader">
      <div className="inner-loader">
        <SnowFlakes />
        <div className="spinner">
          <div className="rect1" />
          <div className="rect2" />
          <div className="rect3" />
          <div className="rect4" />
          <div className="rect5" />
        </div>
      </div>
    </div>;
};
export default Preloader;