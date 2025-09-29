import { useEffect } from 'react';
import WOW from 'wow.js';
import './assets/css/style.css';
import Preloader from './components/Preloader';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import Hero from './components/Hero';
import AppointmentForm from './components/AppointmentForm';
import Maps from './components/Maps';
import BackToTop from './components/BackToTop';
const Contact = () => {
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
    if (document.body) document.body.classList.add('position-relative');
    return () => {
      if (document.body) document.body.classList.remove('position-relative');
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <Hero title='CONTACT US NOW' breadcrumbTitle='Contact' />

      <AppointmentForm />

      <Maps />

      <Footer />

      <BackToTop />
    </>;
};
export default Contact;