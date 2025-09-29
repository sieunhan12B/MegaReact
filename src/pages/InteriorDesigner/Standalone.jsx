import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import './assets/css/custom.css';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import StandaloneBanner from './components/StandaloneBanner';
import StandaloneContent from './components/StandaloneContent';
const InteriorDesignerStandalone = () => {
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

      <StandaloneBanner />

      <StandaloneContent />
    </>;
};
export default InteriorDesignerStandalone;