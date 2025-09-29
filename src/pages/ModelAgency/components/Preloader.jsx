import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(() => {
      $(".loader-area").fadeOut(800);
    }, 3000);
  }, []);
  return <div className="loader-area">
      <div className="loader">
        <span />
        <span />
        <span />
      </div>
    </div>;
};
export default Preloader;