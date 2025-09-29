import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import './assets/css/line-awesome.min.css';
import './assets/css/style.css';
import Footer from './components/Footer';
import HeroWithBreadcrumb from './components/HeroWithBreadcrumb';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import ContactUsForm from './components/ContactUsForm';
import Maps from './components/Maps';
import { AboutParallax, ServicesParallax2 } from './components/parallax-components';
const Contact = () => {
  useEffect(() => {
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

        <HeroWithBreadcrumb className='bg-rates-img' title='Apply Now' />

        <AboutParallax />

        <ContactUsForm />

        <Maps />

        <ServicesParallax2 />

        <Footer />

      </div>
    </>;
};
export default Contact;