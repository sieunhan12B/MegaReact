import WOW from 'wow.js';
import { useEffect } from 'react';
import "@vendor/css/LineIcons.min.css";
import "@vendor/css/cubeportfolio.min.css";
import "@vendor/css/jquery.fancybox.min.css";
import "@vendor/css/owl.carousel.min.css";
import "@vendor/css/revolution-settings.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/css/style.css";
import "@vendor/js/extensions/revolution.extension.carousel.min.js";
import "@vendor/js/extensions/revolution.extension.kenburn.min.js";
import "@vendor/js/extensions/revolution.extension.slideanims.min.js";
import "@vendor/js/jquery.fancybox.min.js";
import "@vendor/js/owl.carousel.min.js";
import "select2/dist/js/select2.min.js";
import Header from './components/Header';
import Preloader from './components/Preloader';
import RestaurantListingHero from './components/RestaurantListingHero';
import ListingFilter from './components/ListingFilter';
import RestaurantGallery from './components/RestaurantGallery';
import Footer from './components/Footer';
import AnimatedCursor from './components/AnimatedCursor';
import BackToTop from './components/BackToTop';
const RestaurantListing = () => {
  const wowAnimation = () => {
    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: false,
      live: true
    });
    new WOW().init();
  };
  useEffect(() => {
    wowAnimation();
    $('.main-banner,home').mousemove(function (e) {
      $('[data-depth]').each(function () {
        const depth = $(this).data('depth');
        const amountMovedX = e.pageX * -depth / 4;
        const amountMovedY = e.pageY * -depth / 4;
        $(this).css({
          'transform': 'translate3d(' + amountMovedX + 'px,' + amountMovedY + 'px, 0)'
        });
      });
    });
  }, []);
  return <>
      <Preloader />

      <Header />

      <RestaurantListingHero />

      <ListingFilter />

      <RestaurantGallery />

      <Footer />

      <AnimatedCursor />

      <BackToTop />
    </>;
};
export default RestaurantListing;