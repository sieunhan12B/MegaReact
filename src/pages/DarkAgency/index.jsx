import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import TopNavbar from './components/TopNavbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import BackToTop from './components/BackToTop';
import "@vendor/css/wow.css";
import '@vendor/css/LineIcons.min.css';
import "./assets/css/line-awesome.min.css";
import './assets/css/style.css';
const DarkAgency = () => {
  useEffect(() => {
    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: false,
      live: true
    }).init();
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.side-nav-menu', 'body');
    toggleDocumentAttribute('data-offset', '400', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '400', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <TopNavbar />

      <Hero />

      <Services />

      <Portfolio />

      <Testimonials />

      <ContactUs />

      <BackToTop />
    </>;
};
export default DarkAgency;