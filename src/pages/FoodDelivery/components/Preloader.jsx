import { useEffect } from "react";
const Preloader = () => {
  useEffect(() => {
    const loadingTimeout = function () {
      setTimeout(function () {
        $('.banner-slider .svg-div').removeClass('svg-anim');
      }, 1000);
    };
    loadingTimeout();
    setTimeout(function () {
      $('.preloader').fadeOut();
      $('.cd-transition-layer').addClass('closing').delay(1000).queue(function () {
        $(this).removeClass("visible closing opening").dequeue();
      });
    }, 1000);
  }, []);
  return <div className="preloader">
      <div className="center">
        <div className="spinner">
          <div className="blob top" />
          <div className="blob bottom" />
          <div className="blob left" />
          <div className="blob move-blob" />
        </div>
      </div>
    </div>;
};
export default Preloader;