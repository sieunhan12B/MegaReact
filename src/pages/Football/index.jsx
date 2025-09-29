import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import Preloader from './components/Preloader';
import WOW from 'wow.js';
import NavigationBar from './components/NavigationBar';
import HeroSlider from './components/HeroSlider';
import LeaguesCard from './components/LeaguesCard';
import ParallaxStats from './components/ParallaxStats';
import LeaderBoard from './components/LeaderBoard';
import OurGallery from './components/OurGallery';
import OurPlayers from './components/OurPlayers';
import TestimonialSlider from './components/TestimonialSlider';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import './assets/css/style.css';
const Football = () => {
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

      <LeaguesCard />

      <ParallaxStats />

      <LeaderBoard />

      <OurGallery />

      <OurPlayers />

      <TestimonialSlider />

      <ContactUs />

      <Footer />

      <BackToTop />
    </>;
};
export default Football;