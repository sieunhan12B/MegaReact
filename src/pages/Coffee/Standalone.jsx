import { useEffect } from 'react';
import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import HeroStandalone from './components/HeroStandalone';
import StandaloneContent from './components/StandaloneContent';
import '@vendor/css/LineIcons.min.css';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import './assets/css/custom.css';
const StandaloneCoffee = () => {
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

      <HeroStandalone />

      <StandaloneContent />

      <Footer />
    </>;
};
export default StandaloneCoffee;