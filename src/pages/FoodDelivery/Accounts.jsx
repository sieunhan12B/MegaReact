import { toggleDocumentAttribute } from '@/utils/layout';
import { useEffect } from 'react';
import "@vendor/css/LineIcons.min.css";
import "@vendor/css/cubeportfolio.min.css";
import "@vendor/css/jquery.fancybox.min.css";
import "@vendor/css/owl.carousel.min.css";
import "@vendor/css/revolution-settings.min.css";
import "./assets/css/line-awesome.min.css";
import 'nouislider/dist/nouislider.min.css';
import "./assets/css/range-slider.css";
import "./assets/css/select2.min.css";
import "./assets/css/style.css";
import "@vendor/js/extensions/revolution.extension.carousel.min.js";
import "@vendor/js/extensions/revolution.extension.kenburn.min.js";
import "@vendor/js/extensions/revolution.extension.slideanims.min.js";
import "@vendor/js/jquery.fancybox.min.js";
import "@vendor/js/owl.carousel.min.js";
import "select2/dist/js/select2.min.js";
import AccountSection from './components/AccountSection';
import AccountsHero from './components/AccountsHero';
import AnimatedCursor from './components/AnimatedCursor';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Header from './components/Header';
import Preloader from './components/Preloader';
const Accounts = () => {
  useEffect(() => {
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

      <Header />

      <AccountsHero />

      <AccountSection />

      <Footer />

      <AnimatedCursor />

      <BackToTop />
    </>;
};
export default Accounts;