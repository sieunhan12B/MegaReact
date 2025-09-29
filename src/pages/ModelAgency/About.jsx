import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import ApplyModel from './components/ApplyModel';
import Footer from './components/Footer';
import HeroWithBreadcrumb from './components/HeroWithBreadcrumb';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import { AboutParallax, ServicesParallax, VideoParallax } from './components/parallax-components';
const About = () => {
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
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    toggleDocumentAttribute('data-offset', '150', 'body');
    if (document.body) document.body.classList.add('bg-dark');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '150', 'body', true);
      if (document.body) document.body.classList.remove('bg-dark');
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <div className="main-content">

        <HeroWithBreadcrumb className='bg-booking-img' title='About Us' />

        <AboutParallax />

        <ServicesParallax />

        <VideoParallax />

        <ApplyModel />

        <Footer />

      </div>
    </>;
};
export default About;