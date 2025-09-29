import { useEffect } from 'react';
const BackToTop = () => {
  useEffect(() => {
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 500) $('.scroll-top-arrow').fadeIn('slow');else $('.scroll-top-arrow').fadeOut('slow');
    });
    $(document).on('click', '.scroll-top-arrow', function () {
      $('html, body').animate({
        scrollTop: 0
      }, 800);
      return false;
    });
  }, []);
  return <a className="scroll-top-arrow" href="">
      <i className="fas fa-angle-up" />
    </a>;
};
export default BackToTop;