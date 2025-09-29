import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import HeroSlider from './components/HeroSlider';
import AboutUs from './components/AboutUs';
import Advertisement from './components/Advertisement';
import Features from './components/Features';
import ReadMoreParallax from './components/ReadMoreParallax';
import OurCrew from './components/OurCrew';
import Showcase from './components/Showcase';
import Testimonials from './components/Testimonials';
import ClientsSlider from './components/ClientsSlider';
import ContactUsForm from './components/ContactUsForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import '@vendor/css/LineIcons.min.css';
import './assets/css/style.css';
import './assets/css/navigation.css';
const Surfing = () => {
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
    toggleDocumentAttribute('data-offset', '90', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '90', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <HeroSlider />

      <AboutUs />

      <Advertisement />

      <Features />

      <ReadMoreParallax />

      <OurCrew />

      <Showcase />

      <Testimonials />

      <ClientsSlider />

      <ContactUsForm />

      <Footer />

      <BackToTop />
    </>;
};
export default Surfing;