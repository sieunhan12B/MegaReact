import { useEffect } from "react";
import { toggleDocumentAttribute, runOnce } from "@/utils";
import WOW from 'wow.js';
import Navbar from "./components/Navbar";
import ProductSwiper from "./components/ProductSwiper";
import Loading from "./components/Loading";
import ProductViewModals from "./components/ProductViewModals";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/ContactUs";
import "@vendor/css/LineIcons.min.css";
import "@vendor/css/wow.css";
import "./assets/css/jquery.pagepiling.css";
import "@vendor/css/jquery.fancybox.min.css";
import "./assets/css/tootik.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/css/style.css";
import "@vendor/js/jquery.appear.js";
import "@vendor/js/jquery.fancybox.min.js";
import "@vendor/js/owl.carousel.min.js";
import "./assets/js/jquery.pagepiling.min.js";
const ProductHotspot = () => {
  function pagePiling() {
    const width = $(window).width();
    if (width && width < 1200) {
      $('.pagedata').removeAttr('id');
      $('html, body').css('overflow-y', 'scroll');

      //All Product Counter
      $('.count').each(function () {
        $(this).appear(function () {
          $(this).prop('Counter', 0).animate({
            Counter: $(this).text()
          }, {
            duration: 3000,
            easing: 'swing',
            step: function (now) {
              $(this).text(Math.ceil(now));
            }
          });
        });
      });
    } else {
      $('#pagepiling').pagepiling({
        direction: 'vertical',
        sectionsColor: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'],
        anchors: ['home-banner', 'all-products', 'reviews', 'contact'],
        scrollingSpeed: 500,
        menu: '#menu',
        easing: 'linear',
        loopBottom: false,
        loopTop: false,
        css3: true,
        navigation: {
          'bulletsColor': '#ffffff',
          'position': 'left',
          'tooltips': ['Home', 'All Products', 'Reviews', 'Contact']
        },
        //events
        onLeave: function (_, nextIndex) {
          //reaching our First section? The one with our normal site?

          $('.navbar-top-default').fadeOut();
          $('.slider-bottom .slider-social').fadeOut();
          $('.slider-copyright').fadeOut();
          if (nextIndex == 1 || nextIndex == 2 || nextIndex == 3 || nextIndex == 4 || nextIndex == 5 || nextIndex == 6 || nextIndex == 7 || nextIndex == 8 || nextIndex == 9 || nextIndex == 10) {
            setTimeout(function () {
              $('.navbar-top-default').fadeIn();
              $('.slider-bottom .slider-social').fadeIn();
              $('.slider-copyright').fadeIn();
            }, 600);
          }

          // All Product Counter
          $('.count').each(() => {
            $(this).appear(() => {
              $(this).prop('Counter', 0).animate({
                Counter: $(this).text()
              }, {
                duration: 3000,
                easing: 'swing',
                step: function (now) {
                  $(this).text(Math.ceil(now));
                }
              });
            });
          });
          //First Slide Animation
          if (nextIndex == 1) {
            $('.content1').addClass('zoomIn');
            setTimeout(function () {
              $('.content1').removeClass('zoomIn');
            }, 1200);
            $('.content2').addClass('zoomIn');
            setTimeout(function () {
              $('.content2').removeClass('zoomIn');
            }, 1400);
            $('.content3').addClass('zoomIn');
            setTimeout(function () {
              $('.content3').removeClass('zoomIn');
            }, 1600);
            $('.section1right').addClass('fadeIn');
            setTimeout(function () {
              $('.section1right').removeClass('fadeIn');
            }, 1800);
            $('.circle1fade').addClass('zoomIn');
            setTimeout(function () {
              $('.circle1fade').removeClass('zoomIn');
            }, 1000);
            $('.circle2fade').addClass('zoomIn');
            setTimeout(function () {
              $('.circle2fade').removeClass('zoomIn');
            }, 1200);
            $('.circle3fade').addClass('zoomIn');
            setTimeout(function () {
              $('.circle3fade').removeClass('zoomIn');
            }, 1400);
            $('.circle4fade').addClass('zoomIn');
            setTimeout(function () {
              $('.circle4fade').removeClass('zoomIn');
            }, 1600);
            $('.circle5fade').addClass('zoomIn');
            setTimeout(function () {
              $('.circle5fade').removeClass('zoomIn');
            }, 1600);
          }
          //Second Slide Animation
          if (nextIndex == 2) {
            $('.section2left').addClass('slideInLeft');
            setTimeout(function () {
              $('.section2left').removeClass('slideInLeft');
            }, 1800);
            $('.section2right').addClass('slideInRight');
            setTimeout(function () {
              $('.section2right').removeClass('slideInRight');
            }, 1800);
            $('.products-fade').addClass('zoomIn');
            setTimeout(function () {
              $('.products-fade').removeClass('zoomIn');
            }, 1600);
          }
          //Third Slide Animation
          if (nextIndex == 3) {
            $('.section3zoom').addClass('zoomIn');
            setTimeout(function () {
              $('.section3zoom').removeClass('zoomIn');
            }, 1600);
            $('.review-zoom1In').addClass('zoomIn');
            setTimeout(function () {
              $('.review-zoom1In').removeClass('zoomIn');
            }, 1000);
            $('.review-zoom2In').addClass('zoomIn');
            setTimeout(function () {
              $('.review-zoom2In').removeClass('zoomIn');
            }, 1200);
            $('.review-zoom3In').addClass('zoomIn');
            setTimeout(function () {
              $('.review-zoom3In').removeClass('zoomIn');
            }, 1400);
            $('.review-zoom4In').addClass('zoomIn');
            setTimeout(function () {
              $('.review-zoom4In').removeClass('zoomIn');
            }, 1600);
          }
          //Fourth Slide Animation
          if (nextIndex == 4) {
            $('.section4left').addClass('slideInLeft');
            setTimeout(function () {
              $('.section4left').removeClass('slideInLeft');
            }, 1800);
          }
        }
      });
    }
  }
  function wowAnimation() {
    const width = $(window).width();
    if (width && width > 991) {
      new WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 0,
        mobile: false,
        live: true
      });
      new WOW().init();
    }
  }
  useEffect(() => {
    runOnce(pagePiling);
    wowAnimation();
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    toggleDocumentAttribute('data-offset', '90', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '90', 'body', true);
    };
  }, []);
  return <>
      <Loading />

      <Navbar />

      <div id="pagepiling">

        <Hero />

        <ProductSwiper />

        <Testimonials />

        <ContactUs />

      </div>

      <ProductViewModals />
    </>;
};
export default ProductHotspot;