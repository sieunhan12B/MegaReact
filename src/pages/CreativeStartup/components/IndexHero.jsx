import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import slide1 from "../assets/img/slide1.jpg";
import slide2 from "../assets/img/slide2.jpg";
import slide3 from "../assets/img/slide3.jpg";
import "../assets/js/slick.js";
import "../assets/js/slick.min.js";
import "../assets/css/slick.css";
import "../assets/css/slick-theme.css";
import "@vendor/js/jquery.appear.js";
import { Col, Container, Row } from 'react-bootstrap';
const IndexHero = () => {
  const sliderAreaRef = useRef(null);
  useEffect(() => {
    $('.slider-detail').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      active: true,
      asNavFor: '.slider-img'
    });
    $('.slider-img').slick({
      vertical: true,
      verticalSwiping: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      asNavFor: '.slider-detail',
      dots: false,
      arrows: false,
      focusOnSelect: true
    });
    $('.slider-arr-up').click(function () {
      $('.slider-img').slick('slickNext');
    });
    $('.slider-arr-down').click(function () {
      $('.slider-img').slick('slickPrev');
    });
    if (sliderAreaRef.current) {
      const offset = $(".slider-area").offset();
      if (offset && sliderAreaRef.current) {
        const sliderTop = offset.top;
        $(window).on('scroll', function () {
          const offsetTop = $(this).scrollTop();
          if (offsetTop && offsetTop > 260) {
            // Set position from top to add class
            if ($('.slider-area').css({
              "margin-top": sliderTop
            })) {
              $('.inner-header').addClass('header-appear');
            }
          } else if ($('.slider-area').css({
            "margin-top": "-40px"
          })) {
            $('.inner-header').removeClass('header-appear');
          }
        });
      }
    }
    const width = $(window).width();
    if (width && width > 780) {
      $('.slider-area,.slider-sec,header').mousemove(function (e) {
        $('[data-depth]').each(function () {
          const depth = $(this).data('depth');
          const amountMovedX = e.pageX * -depth / 4;
          const amountMovedY = e.pageY * -depth / 4;
          $(this).css({
            'transform': 'translate3d(' + amountMovedX + 'px,' + amountMovedY + 'px, 0)'
          });
        });
      });
    }
  }, []);
  return <section className="slider-area" ref={sliderAreaRef}>
      <div className="bg-overlay" />
      <Container className="position-relative">
        <div className="inner-bg-overlay" />
        <Row>
          <Col xs={12} lg={6} className="slider-detail text-center text-lg-left wow fadeInLeft" data-wow-delay=".8s">
            <div className="slider-slide">
              <div className="slider-inner-content">
                <h4 className="slide-heading">CREATIVE <span>DIGITAL AGENCY</span></h4>
                <p className="slide-text">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.</p>
                <a href="#about-sec" className="btn anim-btn rounded-pill scroll">LEARN MORE
                  <span /><span /><span /><span />
                </a>
              </div>
            </div>
            <div className="slider-slide">
              <div className="slider-inner-content">
                <h4 className="slide-heading">MODERN <span>CREATIVE STUDIO</span></h4>
                <p className="slide-text">Lorem Ipsum has been the industry’s standard dummy. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
                <a href="#about-sec" className="btn anim-btn rounded-pill scroll">LEARN MORE
                  <span /><span /><span /><span />
                </a>
              </div>
            </div>
            <div className="slider-slide">
              <div className="slider-inner-content">
                <h4 className="slide-heading">STARTUP <span>MODERN WORKS</span></h4>
                <p className="slide-text">Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy. Lorem ipsum is simply dummy text of the printing and typesetting.</p>
                <a href="#about-sec" className="btn anim-btn rounded-pill scroll">LEARN MORE
                  <span /><span /><span /><span />
                </a>
              </div>
            </div>
          </Col>
          <Col xs={12} lg={6} className="slider-img wow fadeInRight" data-wow-delay=".8s" data-depth="0.1">
            <div className="img-slide">
              <img src={slide1} />
            </div>
            <div className="img-slide">
              <img src={slide2} />
            </div>
            <div className="img-slide">
              <img src={slide3} />
            </div>
          </Col>
        </Row>
        <div className="slider-arrows">
          <Link to="" className="slider-arr slider-arr-up" id="slider-arr-up"><i className="fas fa-angle-up" /></Link>
          <Link to="" className="slider-arr slider-arr-down" id="slider-arr-down"><i className="fas fa-angle-down" /></Link>
        </div>
      </Container>
    </section>;
};
export default IndexHero;