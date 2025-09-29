import { useEffect } from 'react';
import WOW from 'wow.js';
import './assets/css/style.css';
import Footer from './components/Footer';
import Hero from './components/Hero';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import GalleryShuffle from './components/GalleryShuffle';
import BackToTop from './components/BackToTop';
const Gallery = () => {
  useEffect(() => {
    const width = $(window).width();
    if (width && width > 767) {
      new WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 0,
        mobile: false,
        live: true
      }).init();
    }
    if (document.body) document.body.classList.add('position-relative');
    return () => {
      if (document.body) document.body.classList.remove('position-relative');
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <Hero title='MEMBERSHIP PLANS' breadcrumbTitle='Gallery' />

      <GalleryShuffle />

      <Footer />

      <BackToTop />
    </>;
};
export default Gallery;