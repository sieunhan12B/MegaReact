import { useEffect } from 'react';
const BackToTop = () => {
  useEffect(() => {
    $(window).on('scroll', function () {
      const scrolltop = $(this).scrollTop();
      if (scrolltop && scrolltop > 500) $('.scroll-top-arrow').fadeIn('slow');else $('.scroll-top-arrow').fadeOut('slow');
    });
    $(document).on('click', '.scroll-top-arrow', function () {
      $('html, body').animate({
        scrollTop: 0
      }, 800);
      return false;
    });
  }, []);
  return <span className="scroll-top-arrow animated slideInRight"><i className="fas fa-angle-up" /></span>;
};
export default BackToTop;