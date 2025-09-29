import { useEffect } from 'react';
import WOW from 'wow.js';
import About from './components/About';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Hero from './components/Hero';
import NavigationBar from './components/NavigationBar';
import Portfolio from './components/Portfolio';
import Preloader from './components/Preloader';
import Services from './components/Services';
import '@vendor/css/LineIcons.min.css';
import './assets/css/page-animation.css';
import './assets/css/style.css';
const Personal = () => {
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
    if (document.body) document.body.classList.add('signle-layout');
    return () => {
      if (document.body) document.body.classList.remove('signle-layout');
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <div className="main-left" id="main">
        <div className="pt-wrapper">
          <div className="subpages">

            <Hero />

            <About />

            <Services />

            <Portfolio />

            <Clients />

            <Contact />

          </div>
        </div>
      </div>
    </>;
};
export default Personal;