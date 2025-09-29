import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import HeroWithBreadcrumb from './components/HeroWithBreadcrumb';
import Footer from './components/Footer';
import ApplyModel from './components/ApplyModel';
import FlexiblePricing from './components/FlexiblePricing';
import HowItWorksDetail from './components/HowItWorksDetail';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
const HowItWorks = () => {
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
      <div className="main-content">

        <HeroWithBreadcrumb className='bg-services-img' title='How It Works' />

        <FlexiblePricing />

        <HowItWorksDetail />

        <ApplyModel />

        <Footer />

      </div>
    </>;
};
export default HowItWorks;