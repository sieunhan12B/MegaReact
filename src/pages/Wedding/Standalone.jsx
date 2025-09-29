import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import AnimatedCursor from './components/AnimatedCursor';
import BackToTop from './components/BackToTop';
import HeroBanner from './components/HeroBanner';
import StandaloneContent from './components/StandaloneContent';
import Footer from './components/Footer';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
const WeddingStandalone = () => {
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

      <HeroBanner />

      <StandaloneContent />

      <Footer />

      <BackToTop />
    </>;
};
export default WeddingStandalone;