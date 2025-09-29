import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $('.loader').fadeOut(800);
    }, 1500);
  }, []);
  return <div className="loader">
      <div className="inner-loader">
        <div className="loader1" />
      </div>
    </div>;
};
export default Preloader;