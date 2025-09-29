import { useEffect } from 'react';
const BackToTop = () => {
  useEffect(() => {
    $(window).on('scroll', function () {
      const scrolled = $(window).scrollTop();
      if (scrolled && scrolled > 260) $('.go-top').addClass('active');
      if (scrolled && scrolled < 260) $('.go-top').removeClass('active');
    });
    $('.go-top').on('click', function () {
      $("html, body").animate({
        scrollTop: "0"
      }, 100);
    });
  }, []);
  return <div className="go-top"><i className="fas fa-angle-up" /><i className="fas fa-angle-up" /></div>;
};
export default BackToTop;