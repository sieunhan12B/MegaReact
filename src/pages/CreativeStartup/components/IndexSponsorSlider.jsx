import { useEffect } from 'react';
import brand4 from '../assets/img/brand4.png';
import "@vendor/js/owl.carousel.min.js";
import { Col, Container, Row } from 'react-bootstrap';
const IndexSponsorSlider = () => {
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
          items: 2
        },
        600: {
          items: 4
        },
        1000: {
          items: 6
        }
      }
    });
  }, []);
  return <div className="sponser-sec padding-top" id="sponser-sec">
      <Container>
        <Row>
          <Col xs={12}>
            <div className="sponser-tags owl-carousel owl-theme">
              <div className="item">
                <img src={brand4} />
              </div>
              <div className="item">
                <img src={brand4} />
              </div>
              <div className="item">
                <img src={brand4} />
              </div>
              <div className="item">
                <img src={brand4} />
              </div>
              <div className="item">
                <img src={brand4} />
              </div>
              <div className="item">
                <img src={brand4} />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default IndexSponsorSlider;