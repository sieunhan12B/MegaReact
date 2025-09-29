import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import BackToTop from './components/BackToTop';
import NavigationBar from './components/NavigationBar';
import AnimatedCursor from './components/AnimatedCursor';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import ReceptionDate from './components/ReceptionDate';
import Speakers from './components/Speakers';
import WeddingGallery from './components/WeddingGallery';
import GuestsStats from './components/GuestsStats';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
const Wedding = () => {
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
    toggleDocumentAttribute('data-target', '.navbar-nav', 'body');
    toggleDocumentAttribute('data-offset', '100', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar-nav', 'body', true);
      toggleDocumentAttribute('data-offset', '100', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <AnimatedCursor />

      <HeroSlider />

      <AboutSection />

      <ReceptionDate />

      <Speakers />

      <WeddingGallery />

      <GuestsStats />

      <Timeline />

      <Testimonials />

      <ContactUs />

      <Footer />

      <BackToTop />
    </>;
};
export default Wedding;