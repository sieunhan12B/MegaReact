import { useEffect } from 'react';
const BackToTop = () => {
  useEffect(() => {
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 500) {
        $('.bottom-arr').addClass('fixed-at-bottom');
      } else {
        $('.bottom-arr').removeClass('fixed-at-bottom');
      }
    });
    $(document).on('click', '.scroll-top-arrow', function () {
      $('html, body').animate({
        scrollTop: 0
      }, 400);
      return false;
    });
  }, []);
  return <div className="bottom-arr scroll-top-arrow">
      <i className="las la-angle-up" />
    </div>;
};
export default BackToTop;