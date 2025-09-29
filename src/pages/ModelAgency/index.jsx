import { useEffect } from 'react';
import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import HomeContent from './components/HomeContent';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
const ModelAgency = () => {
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
    toggleDocumentAttribute('data-offset', '150', 'body');
    if (document.body) document.body.classList.add('bg-dark');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '150', 'body', true);
      if (document.body) document.body.classList.remove('bg-dark');
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <HomeContent />
    </>;
};
export default ModelAgency;