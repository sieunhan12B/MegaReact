import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import AnimatedCursor from './components/AnimatedCursor';
import HeroBanner from './components/HeroBanner';
import JoinEvent from './components/JoinEvent';
import Countdown from './components/Countdown';
import SpeakerSection from './components/SpeakerSection';
import BrandsSection from './components/BrandsSection';
import Map from './components/Map';
import Footer from './components/Footer';
import './assets/css/line-awesome.min.css';
import './assets/css/layers.css';
import './assets/css/settings.css';
import './assets/css/style.css';
const AboutEvent = () => {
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

      <NavigationBar />

      <AnimatedCursor />

      <HeroBanner />

      <JoinEvent />

      <Countdown />

      <SpeakerSection />

      <BrandsSection />

      <Map />

      <Footer />
    </>;
};
export default AboutEvent;