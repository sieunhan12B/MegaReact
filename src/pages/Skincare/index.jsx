import { useEffect } from 'react';
import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import AboutUs2 from './components/AboutUs2';
import Gallery from './components/Gallery';
import Testimonial from './components/Testimonial';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import '@vendor/css/wow.css';
import '@vendor/css/LineIcons.min.css';
import './assets/css/style.css';
const Skincare = () => {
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
    toggleDocumentAttribute('data-offset', '100', 'body');
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    return () => {
      toggleDocumentAttribute('data-offset', '100', 'body', true);
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <Hero />

      <AboutUs />

      <AboutUs2 />

      <Gallery />

      <Testimonial />

      <ContactUs />

      <Footer />
    </>;
};
export default Skincare;