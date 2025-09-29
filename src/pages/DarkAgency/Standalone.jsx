import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import TopNavbar from './components/TopNavbar';
import StandaloneBanner from './components/StandaloneBanner';
import StandaloneContent from './components/StandaloneContent';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import '@vendor/css/LineIcons.min.css';
import "@vendor/css/wow.css";
import "./assets/css/line-awesome.min.css";
import './assets/css/style.css';
const Standalone = () => {
  useEffect(() => {
    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: false,
      live: true
    }).init();
  }, []);
  return <>
      <Preloader />

      <TopNavbar />

      <StandaloneBanner />

      <StandaloneContent />

      <Footer />

      <BackToTop />
    </>;
};
export default Standalone;