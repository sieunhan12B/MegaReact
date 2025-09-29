import { useEffect, useState } from "react";
import { Swiper as SwiperComponent, SwiperSlide } from 'swiper/react';
import { FreeMode, Thumbs, EffectCoverflow, Pagination, Navigation, Autoplay, Controller } from 'swiper/modules';
import client1 from "../assets/img/client1.jpg";
import client2 from "../assets/img/client2.jpg";
import client3 from "../assets/img/client3.jpg";
import client4 from "../assets/img/client4.jpg";

// import "./assets/css/slick-theme.css"
// import "./assets/css/slick.css"

// import "slick-slider/slick/slick.js"
// import "../assets/js/slick.min.js"
import '@vendor/js/parallaxie.min.js';
import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/effect-coverflow';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import '../assets/css/swiperjs.css';
import { Col, Container, Row } from "react-bootstrap";
const TestimonialsSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbsSwiper, setThumbsSwiper] = useState();
  console.log('active index', activeIndex);
  useEffect(() => {
    jQuery($ => {
      const width = $(window).width();
      if (width && width < 780) {
        $('.parallax').addClass("parallax-disable");
      } else {
        $('.parallax').removeClass("parallax-disable");

        // parallax
        $(".parallax").parallaxie({
          speed: 0.55,
          offset: 0
        });
      }

      // const $imagesSlider = $(".client-feedback>div"),
      //   $thumbnailsSlider = $(".client-thumbnails>div");

      // Images Options
      // $imagesSlider.slick({
      //   speed: 300,
      //   slidesToShow: 1,
      //   slidesToScroll: 1,
      //   cssEase: 'linear',
      //   fade: true,
      //   dots: true,
      //   arrows: false,
      //   autoplay: false,
      //   draggable: false,
      //   asNavFor: ".client-thumbnails>div",
      // });

      // // Thumbnails Options
      // $thumbnailsSlider.slick({
      //   speed: 300,
      //   slidesToShow: 3,
      //   slidesToScroll: 1,
      //   cssEase: 'linear',
      //   autoplay: true,
      //   arrows: false,
      //   centerMode: true,
      //   draggable: false,
      //   focusOnSelect: true,
      //   asNavFor: ".client-feedback>div",
      // });
    });
  }, []);
  return <section id="client" className="testimonial padding-top padding-bottom position-relative parallax">
      <div className="bg-overlay" />
      <Container>
        <Row>
          <Col md={12}>

            <div className="feedback-slides">
              <div className="client-thumbnails">
                <SwiperComponent thumbs={{
                swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null
              }} onSlideChange={s => setActiveIndex(s.realIndex)} autoplay modules={[Thumbs, FreeMode, EffectCoverflow, Navigation, Autoplay, Controller]} effect='coverflow' slidesPerView='auto' coverflowEffect={{
                rotate: 0,
                stretch: 30,
                depth: 150,
                scale: 0.8,
                modifier: 1.5,
                slideShadows: false
              }} className='slick-initialized slick-slider swiper-container two' wrapperClass='slick-list slick-track' centeredSlides loop>
                  <SwiperSlide className="item">
                    <div className="img-fill"><img src={client2} alt="client" /></div>
                    <div className="title">
                      <h3 className="user-name">John Terry</h3>
                      <p className="user-designation">New York City</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="img-fill"><img src={client1} alt="client" /></div>
                    <div className="title">
                      <h3 className="user-name">Jessica D Miller</h3>
                      <p className="user-designation">New York City</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="img-fill"><img src={client3} alt="client" /></div>
                    <div className="title">
                      <h3 className="user-name">David Muller</h3>
                      <p className="user-designation">New York City</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="img-fill"><img src={client4} alt="client" /></div>
                    <div className="title">
                      <h3 className="user-name">Julia Tracker</h3>
                      <p className="user-designation">New York City</p>
                    </div>
                  </SwiperSlide>
                </SwiperComponent>
              </div>
              <div className="client-feedback">
                <SwiperComponent pagination={{
                clickable: true,
                renderBullet: (index, className) => {
                  return `<li class="${className} ${index === activeIndex ? 'slick-active' : ''}"><button>${index + 1}</button></li>`;
                },
                bulletActiveClass: 'slick-active',
                horizontalClass: 'slick-dots'
              }} onSwiper={setThumbsSwiper} modules={[Pagination]}>
                  <SwiperSlide className="item">
                    <div className="single-feedback">
                      <p className="text">“Lorem ipsum dolor sit amet, consectetur adipiscing elit. In gravida eu arcu a pharetra. Cras varius semper pharetra. Pellentesque sed feugiat nisi.”</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="single-feedback">
                      <p className="text">“Lorem ipsum dolor sit amet, consectetur adipiscing elit. In gravida eu arcu a pharetra. Cras varius semper pharetra.”</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="single-feedback">
                      <p className="text">“Lorem ipsum dolor sit amet, consectetur adipiscing elit, incididunt ut labore et dolore magna. Quis ipsum suspendisse ultrices gravida.”</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="item">
                    <div className="single-feedback">
                      <p className="text">“ Lorem ipsum dolor sit amet, consectetur adipiscing elit. In gravida eu arcu a pharetra. Cras varius semper pharetra. Pellentesque sed feugiat nisi. ”</p>
                    </div>
                  </SwiperSlide>
                </SwiperComponent>
              </div>
            </div>

          </Col>
        </Row>
      </Container>
    </section>;
};
export default TestimonialsSlider;