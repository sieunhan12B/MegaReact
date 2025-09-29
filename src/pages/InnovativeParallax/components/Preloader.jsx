import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $(".loader").fadeOut("slow");
    }, 1000);
  }, []);
  return <div className="loader">
      <div className="cssload-loader">
        <div className="cssload-inner cssload-one" />
        <div className="cssload-inner cssload-two" />
        <div className="cssload-inner cssload-three" />
      </div>
    </div>;
};
export default Preloader;