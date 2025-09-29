import { useEffect } from 'react';
const BackToTop = () => {
  useEffect(() => {
    const $window = $(window);
    const $root = $("html, body");
    const amountScrolled = 700;
    const backBtn = $("a.back-top");
    $window.on("scroll", function () {
      const windowScroll = $window.scrollTop();
      if (windowScroll && windowScroll > amountScrolled) {
        backBtn.addClass("back-top-visible");
      } else {
        backBtn.removeClass("back-top-visible");
      }
    });
    backBtn.on("click", function () {
      $root.animate({
        scrollTop: 0
      }, 700);
      return false;
    });
  }, []);
  return <a href="#" className="back-top">
      <i className="fa fa-angle-up" />
    </a>;
};
export default BackToTop;