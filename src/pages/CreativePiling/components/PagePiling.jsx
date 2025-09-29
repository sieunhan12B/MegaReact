import { useEffect } from 'react';
import { runOnce } from '@/utils/fn';
import PilingSlide1 from './PilingSlide1';
import PilingSlide2 from './PilingSlide2';
import PilingSlide3 from './PilingSlide3';
import PilingSlide4 from './PilingSlide4';
import PilingSlide5 from './PilingSlide5';
import PilingSlide6 from './PilingSlide6';
import "../assets/css/jquery.pagepiling.css";
import '../assets/css/pagepiling.css';
import "../assets/js/jquery.pagepiling.min.js";
function pagePilingInit() {
  const width = $(window).width();
  if (width && width < 1020) {
    $('.pagedata').removeAttr('id');
    $('html, body').css('overflow-y', 'scroll');
  } else {
    $('#pagepiling').pagepiling({
      direction: 'vertical',
      sectionsColor: ['#171717', '#171717', '#171717', '#171717', '#171717', '#171717'],
      anchors: ['page1', 'page2', 'page3', 'page4', 'page5', 'page6'],
      scrollingSpeed: 500,
      easing: 'linear',
      loopBottom: false,
      loopTop: false,
      css3: true,
      navigation: {
        'bulletsColor': '#535353',
        'position': 'right'
      },
      onLeave: function (_index, nextIndex) {
        //reaching our First section? The one with our normal site?
        $('.navbar-top-default').fadeOut();
        $('.slider-social a').fadeOut();
        $('#pp-nav.right').fadeOut();
        if (nextIndex == 1 || nextIndex == 2 || nextIndex == 3 || nextIndex == 4 || nextIndex == 5 || nextIndex == 6 || nextIndex == 7 || nextIndex == 8 || nextIndex == 9 || nextIndex == 10) {
          setTimeout(function () {
            $('.navbar-top-default').fadeIn();
            $('.slider-social a').fadeIn();
            $('#pp-nav.right').fadeIn();
          }, 600);
        }
      }
    });
  }
}
const PagePiling = () => {
  useEffect(() => {
    runOnce(pagePilingInit);
  }, []);
  return <div id="pagepiling">
      <PilingSlide1 />
      <PilingSlide2 />
      <PilingSlide3 />
      <PilingSlide4 />
      <PilingSlide5 />
      <PilingSlide6 />
    </div>;
};
export default PagePiling;