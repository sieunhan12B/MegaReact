import { useEffect } from 'react';
import "@vendor/css/LineIcons.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/js/notify.min.js";
import Preloader from './components/Preloader';
import AnimatedCursor from './components/AnimatedCursor';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Header from './components/Header';
import RestaurantDetailHero from './components/RestaurantDetailHero';
import RestaurantDetailDishes from './components/RestaurantDetailDishes';
import "./assets/css/style.css";
const RestaurantDetail = () => {
  useEffect(() => {
    $('.detail-page-sec .tab-content .food-list').on('click', function () {
      $.notify("Item added successfully", "success");
    });
  }, []);
  return <>
      <Preloader />

      <Header />

      <RestaurantDetailHero />

      <RestaurantDetailDishes />

      <Footer />

      <AnimatedCursor />

      <BackToTop />
    </>;
};
export default RestaurantDetail;