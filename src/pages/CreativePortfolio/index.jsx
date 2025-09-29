import { useEffect } from 'react';
import WOW from 'wow.js';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import SlideCard from './components/SlideCard';
import { homeSlides } from './assets/data';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/css/LineIcons.min.css';
import './assets/css/style.css';
import '@vendor/js/jquery.fancybox.min.js';
import { Row } from 'react-bootstrap';
const CreativePortfolio = () => {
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
    $('[data-fancybox="images"]').fancybox({
      margin: [44, 0, 22, 0],
      thumbs: {
        autoStart: true,
        axis: 'x'
      }
    });
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <section className="p-0">
        <Row>

          {homeSlides.map((item, idx) => <SlideCard item={item} key={idx} />)}

        </Row>
      </section>

    </>;
};
export default CreativePortfolio;