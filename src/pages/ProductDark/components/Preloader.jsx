import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $('.loader-bg').fadeOut();
    }, 1000);
  }, []);
  return <div className="loader-bg">
      <div className="svg-loader">
        <svg viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={45} />
        </svg>
      </div>
    </div>;
};
export default Preloader;