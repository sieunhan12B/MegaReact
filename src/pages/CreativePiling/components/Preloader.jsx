import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $("#loader-fade").fadeOut("slow");
      $('.side-menu').removeClass('dnone');
    }, 1000);
  }, []);
  return <div className="loader" id="loader-fade">
      <div className="linear-activity">
        <div className="indeterminate" />
      </div>
    </div>;
};
export default Preloader;