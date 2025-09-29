import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $('.preloader').fadeOut();
    }, 1000);
  }, []);
  return <div className="preloader">
      <div className="centrize full-width">
        <div className="vertical-center">
          <div className="loader">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>;
};
export default Preloader;