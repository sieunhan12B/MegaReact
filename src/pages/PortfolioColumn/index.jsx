import { useEffect } from 'react';
import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import Carousel from './components/Carousel';
import ContactUs from './components/ContactUs';
import Modals from './components/Modals';
import '@vendor/css/LineIcons.min.css';
import './assets/css/modelWindow.css';
import './assets/css/style.css';
const PortfolioColumn = () => {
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

      <Carousel />

      <ContactUs />

      <Modals />
    </>;
};
export default PortfolioColumn;