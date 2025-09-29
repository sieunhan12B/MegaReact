import { useEffect } from 'react';
import WOW from 'wow.js';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import StandaloneBanner from './components/StandaloneBanner';
import StandaloneContent from './components/StandaloneContent';
import '@vendor/css/LineIcons.min.css';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import './assets/css/custom.css';
const Standalone = () => {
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
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <StandaloneBanner />

      <StandaloneContent />

      <Footer />
    </>;
};
export default Standalone;