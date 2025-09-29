import { toggleDocumentAttribute } from '@/utils';
import WOW from 'wow.js';
import { useEffect } from 'react';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import DesignerHero from './components/DesignerHero';
import AboutSection from './components/AboutSection';
import DesignerFeatures from './components/DesignerFeatures';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import BlogSection from './components/BlogSection';
import ContactUs from './components/ContactUs';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import './assets/css/custom.css';
const InteriorDesigner = () => {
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

      <DesignerHero />

      <AboutSection />

      <DesignerFeatures />

      <Portfolio />

      <Testimonials />

      <BlogSection />

      <ContactUs />
    </>;
};
export default InteriorDesigner;