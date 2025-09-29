import { useEffect } from 'react';
import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import StandaloneBanner from './components/StandaloneBanner';
import StandaloneContent from './components/StandaloneContent';
import Footer from './components/Footer';
import '@vendor/css/wow.css';
import './assets/css/style.css';
const SkincareStandalone = () => {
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
    toggleDocumentAttribute('data-offset', '100', 'body');
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    return () => {
      toggleDocumentAttribute('data-offset', '100', 'body', true);
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <StandaloneBanner />

      <StandaloneContent />

      <Footer />
    </>;
};
export default SkincareStandalone;