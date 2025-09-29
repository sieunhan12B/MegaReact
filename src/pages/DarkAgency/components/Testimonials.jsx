import { useEffect } from 'react';
import "@vendor/css/owl.carousel.min.css";
import "@vendor/js/owl.carousel.min.js";
import testimonial1 from '../assets/img/testimonial-1.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const Testimonials = () => {
  useEffect(() => {
    $('.review-carousel').owlCarousel({
      loop: true,
      margin: 10,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: false,
      autoplayTimeout: 8000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 1
        },
        1000: {
          items: 1
        }
      }
    });
  }, []);
  return <section className="testimonial-sec padding-top padding-bottom" id="testimonial-sec">
      <Container>
        <Row>
          <Col xs={12} lg={0}>
            <div className="heading-area">
              <h4 className="heading wow slideInLeft">happy customers</h4>
            </div>
          </Col>
          <Col xs={12} lg={12} className="position-relative">
            <div className="image-holder wow slideInRight">
              <img src={testimonial1} alt="test1-img" />
            </div>
            <div className="review-carousel owl-carousel owl-theme">
              <div className="item">
                <Row className="padding-top align-items-center">
                  <Col md={8}>
                    <div className="review-detail position-relative">
                      <i className="fas fa-quote-left quote-icon-left" />
                      <p className="text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                      <i className="fas fa-quote-right quote-icon-right" />
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="user-detail">
                      <h4 className="user-name">David William</h4>
                      <p className="user-loc">Newyork City</p>
                    </div>
                  </Col>
                </Row>
              </div>
              <div className="item">
                <Row className="padding-top align-items-center">
                  <Col md={8}>
                    <div className="review-detail position-relative">
                      <i className="fas fa-quote-left quote-icon-left" />
                      <p className="text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                      <i className="fas fa-quote-right quote-icon-right" />
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="user-detail">
                      <h4 className="user-name">Harry Potter</h4>
                      <p className="user-loc">Newyork City</p>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Testimonials;