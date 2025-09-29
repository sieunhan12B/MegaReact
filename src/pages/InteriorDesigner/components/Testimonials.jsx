import { useEffect } from 'react';
import client1 from '../assets/images/client-1.jpg';
import client2 from '../assets/images/client-2.png';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Testimonials = () => {
  useEffect(() => {
    $('.testimonial-box').owlCarousel({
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
          items: 1
        },
        1000: {
          items: 1
        }
      }
    });
  }, []);
  return <section className="testimonial-sec testimonial-img" id="testimonial">
      <Container>
        <Row>
          <Col lg={6}>
            <div className="testimonial-area">
              <h2 className="testimonial-heading">satisfied <span className="d-block">customers</span></h2>
              <h4 className="testimonial-des">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</h4>
            </div>
          </Col>
          <Col lg={6}>
            <div className="testimonial-carousel wow fadeInRight">
              <div className="testimonial-box owl-carousel owl-theme">
                <div className="item text-center">
                  <div className="icon-holder">
                    <i className="fas fa-quote-right" />
                  </div>
                  <p className="testimonial-text">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus.
                  </p>
                  <div className="img-holder">
                    <img src={client1} alt="image" />
                  </div>
                  <h4 className="user-name">Sara Williams</h4>
                </div>
                <div className="item text-center">
                  <div className="icon-holder">
                    <i className="fas fa-quote-right" />
                  </div>
                  <p className="testimonial-text">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus.
                  </p>
                  <div className="img-holder">
                    <img src={client2} alt="image" />
                  </div>
                  <h4 className="user-name">Julia Miltese</h4>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Testimonials;