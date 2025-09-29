import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(() => {
      $(".loader-area").fadeOut(1000);
    }, 1000);
  }, []);
  return <div className="loader-area">
      <div className="loader">
        <div className="one" />
        <div className="two" />
        <div className="three" />
      </div>
    </div>;
};
export default Preloader;