import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $(".loader").fadeOut("slow");
    }, 1000);
  }, []);
  return <div className="loader center-block">
      <div className="loader-spinner" />
    </div>;
};
export default Preloader;