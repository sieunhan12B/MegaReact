import { useEffect } from 'react';
import speakerBg1 from '../assets/img/speaker_bg1.jpg';
import brand1 from '../assets/img/brand1.png';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const BrandsSection = () => {
  useEffect(() => {
    $('.sponser-tags').owlCarousel({
      loop: true,
      margin: 20,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 10000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 2
        },
        1000: {
          items: 4
        }
      }
    });
  }, []);
  return <div className="brand-sec" id="brand-sec" style={{
    background: `url("${speakerBg1}")`
  }}>
      <Container>
        <Row className="no-gutters">
          <Col xs={12}>
            <div className="sponser-tags owl-carousel owl-theme">
              <div className="item brand-img d-flex justify-content-center">
                <img src={brand1} alt="brand1" />
              </div>
              <div className="item brand-img d-flex justify-content-center">
                <img src={brand1} alt="brand2" />
              </div>
              <div className="item brand-img d-flex justify-content-center">
                <img src={brand1} alt="brand3" />
              </div>
              <div className="item brand-img d-flex justify-content-center">
                <img src={brand1} alt="brand4" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default BrandsSection;