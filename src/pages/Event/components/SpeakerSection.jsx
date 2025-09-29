import { useEffect } from 'react';
import t1Img from '../assets/img/t1.jpg';
import t2Img from '../assets/img/t2.jpg';
import t3Img from '../assets/img/t3.jpg';
import t4Img from '../assets/img/t4.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const SpeakerSection = () => {
  useEffect(() => {
    $('.speaker-sec .slider-social').mouseenter(function () {
      $('.speaker-sec ~ .aimated-cursor').removeClass('magic');
      $('.cursor').css({
        border: "2px solid rgb(0, 0, 0)"
      });
    });
    $('.speaker-sec .slider-social').mouseleave(function () {
      $('.speaker-sec ~ .aimated-cursor').addClass('magic');
      $('.cursor').css({
        border: "2px solid rgb(255, 255, 255)"
      });
    });
    $('.speaker').owlCarousel({
      loop: true,
      margin: 20,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 8000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 2
        },
        1000: {
          items: 3
        },
        1500: {
          items: 4
        }
      }
    });
  }, []);
  return <div className="speaker-sec" id="speaker-sec">
      <Container>
        <Row className="text-center speakers-detail">
          <Col xs={12}>
            <span className="sub-heading">Listen to the</span>
            <h4 className="large-heading">Event Organizers</h4>
            <span className="fly-line" />
          </Col>
        </Row>
        <div className="speaker owl-carousel owl-theme text-center">
          <div className="item speaker-info">
            <div className="image-holder">
              <img src={t2Img} alt="speaker" />
              <div className="overlay d-flex justify-content-center align-items-center">
                <div className="speaker-links">
                  <ul>
                    <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                    <li><a href="#"><i className="fab fa-twitter" /></a></li>
                    <li><a href="#"><i className="fab fa-instagram" /></a></li>
                  </ul>
                </div>
              </div>
            </div>
            <h4 className="speaker-name">James Anderson</h4>
            <p className="speaker-detail">Founder, Cards</p>
          </div>
          <div className="item speaker-info">
            <div className="image-holder">
              <img src={t1Img} alt="speaker" />
              <div className="overlay d-flex justify-content-center align-items-center">
                <div className="speaker-links">
                  <ul>
                    <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                    <li><a href="#"><i className="fab fa-twitter" /></a></li>
                    <li><a href="#"><i className="fab fa-instagram" /></a></li>
                  </ul>
                </div>
              </div>
            </div>
            <h4 className="speaker-name">James Anderson</h4>
            <p className="speaker-detail">Founder, Cards</p>
          </div>
          <div className="item speaker-info">
            <div className="image-holder">
              <img src={t3Img} alt="speaker" />
              <div className="overlay d-flex justify-content-center align-items-center">
                <div className="speaker-links">
                  <ul>
                    <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                    <li><a href="#"><i className="fab fa-twitter" /></a></li>
                    <li><a href="#"><i className="fab fa-instagram" /></a></li>
                  </ul>
                </div>
              </div>
            </div>
            <h4 className="speaker-name">James Anderson</h4>
            <p className="speaker-detail">Founder, Cards</p>
          </div>
          <div className="item speaker-info">
            <div className="image-holder">
              <img src={t4Img} alt="speaker" />
              <div className="overlay d-flex justify-content-center align-items-center">
                <div className="speaker-links">
                  <ul>
                    <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                    <li><a href="#"><i className="fab fa-twitter" /></a></li>
                    <li><a href="#"><i className="fab fa-instagram" /></a></li>
                  </ul>
                </div>
              </div>
            </div>
            <h4 className="speaker-name">James Anderson</h4>
            <p className="speaker-detail">Founder, Cards</p>
          </div>
        </div>
      </Container>
    </div>;
};
export default SpeakerSection;