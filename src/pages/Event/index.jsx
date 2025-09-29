import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import BackToTop from './components/BackToTop';
import NavigationBar from './components/NavigationBar';
import AnimatedCursor from './components/AnimatedCursor';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import CounterSection from './components/CounterSection';
import SpeakerSection from './components/SpeakerSection';
import PortfolioGallery from './components/PortfolioGallery';
import Pricing from './components/Pricing';
import TimelineSection from './components/TimelineSection';
import Testimonials from './components/Testimonials';
import BrandsSection from './components/BrandsSection';
import Map from './components/Map';
import Footer from './components/Footer';
import './assets/css/line-awesome.min.css';
import './assets/css/layers.css';
import './assets/css/settings.css';
import './assets/css/style.css';
const Event = () => {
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
    toggleDocumentAttribute('data-offset', '100', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '100', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <BackToTop />

      <NavigationBar />

      <AnimatedCursor />

      <HeroSlider />

      <AboutSection />

      <CounterSection />

      <SpeakerSection />

      <PortfolioGallery />

      <Pricing />

      <TimelineSection />

      <Testimonials />

      <BrandsSection />

      <Map />

      <Footer />
    </>;
};
export default Event;