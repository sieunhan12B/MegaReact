import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $('.preloader').fadeOut();
    }, 1000);
  }, []);
  return <div className="preloader">
      <div className="center">
        <div className="loader loader-32">
          <div className="loader-container">
            <div className="ball-wrapper">
              <div className="ball-holder">
                <div className="ball" />
              </div>
              <div className="shadow" />
            </div>
            <div className="ball-wrapper">
              <div className="ball-holder">
                <div className="ball" />
              </div>
              <div className="shadow" />
            </div>
            <div className="ball-wrapper">
              <div className="ball-holder">
                <div className="ball" />
              </div>
              <div className="shadow" />
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default Preloader;