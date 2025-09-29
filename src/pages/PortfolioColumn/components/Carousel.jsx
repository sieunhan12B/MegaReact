import { useEffect } from 'react';
import slide1 from '../assets/img/slide1.jpg';
import slide2 from '../assets/img/slide2.jpg';
import slide3 from '../assets/img/slide3.jpg';
import slide4 from '../assets/img/slide4.jpg';
import slide5 from '../assets/img/slide5.jpg';
import slide6 from '../assets/img/slide6.jpg';
import slide7 from '../assets/img/slide7.jpg';
import thumb1 from '../assets/img/thumb-1.jpg';
import thumb2 from '../assets/img/thumb-2.jpg';
import thumb3 from '../assets/img/thumb-3.jpg';
import thumb4 from '../assets/img/thumb-4.jpg';
import thumb5 from '../assets/img/thumb-5.jpg';
import thumb6 from '../assets/img/thumb-6.jpg';
import thumb7 from '../assets/img/thumb-7.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/css/jquery.fancybox.min.css';
import '../assets/css/modelWindow.css';
import '@vendor/js/jquery.fancybox.min.js';
import '@vendor/js/owl.carousel.min.js';
const Carousel = () => {
  const initOwlCarousel = () => {
    const syncPosition = el => {
      const count = el.item.count - 1;
      let current = Math.round(el.item.index - el.item.count / 2 - .5);
      if (current < 0) {
        current = count;
      }
      if (current > count) {
        current = 0;
      }
      sync2.find(".owl-item").removeClass("current").eq(current).addClass("current");
      const onscreen = sync2.find('.owl-item.active').length - 1;
      const start = sync2.find('.owl-item.active').first().index();
      const end = sync2.find('.owl-item.active').last().index();
      if (current > end) {
        sync2.data('owl.carousel').to(current, 100, true);
      }
      if (current < start) {
        sync2.data('owl.carousel').to(current - onscreen, 100, true);
      }
    };
    const syncPosition2 = el => {
      if (syncedSecondary) {
        const number = el.item.index;
        sync1.data('owl.carousel').to(number, 100, true);
      }
    };
    const sync1 = $("#sync1");
    const sync2 = $("#sync2");
    const slidesPerPage = 4;
    const syncedSecondary = true;
    sync1.owlCarousel({
      center: true,
      autoWidth: true,
      singleItem: true,
      items: 3,
      slideSpeed: 3000,
      nav: true,
      dots: false,
      loop: true,
      margin: 0,
      autoplay: false,
      responsiveRefreshRate: 200,
      transitionStyle: "fade",
      0: {
        items: 1
      },
      480: {
        items: 1
      },
      800: {
        items: 1
      }
    }).on('changed.owl.carousel', syncPosition);
    sync2.on('initialized.owl.carousel', () => {
      sync2.find(".owl-item").eq(0).addClass("current");
    }).owlCarousel({
      items: slidesPerPage,
      dots: false,
      nav: false,
      smartSpeed: 200,
      slideSpeed: 500,
      slideBy: slidesPerPage,
      responsiveRefreshRate: 100
    }).on('changed.owl.carousel', syncPosition2);
    sync2.on("click", ".owl-item", function (e) {
      e.preventDefault();
      const number = $(this).index();
      sync1.data('owl.carousel').to(number, 300, true);
    });
    $("[data-fancybox]").fancybox({
      afterShow: function () {
        const owl = $('#sync1');
        owl.trigger('stop.owl.autoplay');
      },
      afterClose: function () {
        const owl = $('#sync1');
        owl.trigger('play.owl.autoplay');
      }
    });
  };
  const morphicWindow = x => {
    const owl = $('#sync1');
    owl.trigger('stop.owl.autoplay');
    setTimeout(function () {
      $('#' + x).addClass("modal-view").fadeIn(800);
    }, 50);
    setTimeout(function () {
      $('body').addClass('show-modal').fadeIn(800);
    }, 50);
  };
  useEffect(() => {
    $('.main-page-section').show();
    initOwlCarousel();
  }, []);
  return <div className="main-page-section">
      <div id="sync1" className="owl-carousel owl-theme">
        <div id="image1" className="item position-relative" style={{
        backgroundImage: `url("${slide2}")`,
        width: 540
      }}>
          <h1 className="text-left item-num-top">01</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">01</h3>
            <h1>automotive club</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a href="" onClick={() => morphicWindow('morphic-window1')} className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image2" className="item" style={{
        backgroundImage: `url("${slide3}")`,
        width: 680
      }}>
          <h1 className="text-left item-num-top">02</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">02</h3>
            <h1>Luxuries shoot</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a href="" onClick={() => morphicWindow('morphic-window2')} className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image3" className="item" style={{
        backgroundImage: `url("${slide6}")`,
        width: 850
      }}>
          <h1 className="text-left item-num-top">03</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">03</h3>
            <h1>city of lights</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a href="" onClick={() => morphicWindow('morphic-window3')} className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image4" className="item" style={{
        backgroundImage: `url("${slide4}")`,
        width: 600
      }}>
          <h1 className="text-left item-num-top">04</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">04</h3>
            <h1>plantation</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a href="" onClick={() => morphicWindow('morphic-window4')} className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image5" className="item" style={{
        backgroundImage: `url("${slide5}")`,
        width: 700
      }}>
          <h1 className="text-left item-num-top">05</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">05</h3>
            <h1>modest fashion</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a data-fancybox href={slide5} className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image7" className="item" style={{
        backgroundImage: `url("${slide7}")`,
        width: 650
      }}>
          <h1 className="text-left item-num-top">06</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">06</h3>
            <h1>capoeira dancing </h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a data-fancybox href="https://vimeo.com/198376997" className="btn black-btn">View Details</a>
          </div>
        </div>
        <div id="image6" className="item" style={{
        backgroundImage: `url("${slide1}")`,
        width: 680
      }}>
          <h1 className="text-left item-num-top">07</h1>
          <div className="carosuel-overlay" />
          <div className="carosuel-content">
            <h3 className="subheading">07</h3>
            <h1>body fitness</h1>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. </p>
            <a href="" onClick={() => morphicWindow('morphic-window5')} className="btn black-btn">View Details</a>
          </div>
        </div>
      </div>

      <div id="sync2" className="owl-carousel owl-theme">
        <div className="item" style={{
        backgroundImage: `url("${thumb2}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb3}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb6}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb4}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb5}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb7}")`
      }} />
        <div className="item" style={{
        backgroundImage: `url("${thumb1}")`
      }} />
      </div>
    </div>;
};
export default Carousel;