import { useEffect } from 'react';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import testimonialGirl from '../assets/img/testimonial-girl.png';
import testimonialImg from '../assets/img/testimonial.png';
import { Col, Row } from 'react-bootstrap';
const Testimonial = () => {
  useEffect(() => {
    $('.testimonial-carousel').owlCarousel({
      loop: true,
      margin: 30,
      autoplay: true,
      nav: false,
      dots: false,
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
  return <section className="testimonial-section" id="testimonials">
      <Row className="no-gutters">
        <Col lg={6} md={12} sm={12} className="img-section wow fadeInLeft" data-wow-delay="400ms">
          <div className="img-area">
            <img src={testimonialGirl} alt="img" />
          </div>
        </Col>
        <Col lg={6} md={12} sm={12} className="carousel-section wow fadeInRight" data-wow-delay="400ms">
          <h2 className="heading text-center">Happy Customers</h2>
          <div className=" text-center testimonial-carousel owl-carousel owl-themes active">
            <div className="item">
              <div className="testimonials">
                <div className="quote">
                  <i className="fas fa-quote-right" />
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus.</p>
                <div className="testimonial-image">
                  <img src={testimonialImg} alt="image" />
                </div>
                <h5>Sara Williams</h5>
              </div>
            </div>
            <div className="item active">
              <div className="testimonials">
                <div className="quote">
                  <i className="fas fa-quote-right" />
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus.</p>
                <div className="testimonial-image">
                  <img src={testimonialImg} alt="image" />
                </div>
                <h5>Sara Williams</h5>
              </div>
            </div>
            <div className="item">
              <div className="testimonials">
                <div className="quote">
                  <i className="fas fa-quote-right" />
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus.</p>
                <div className="testimonial-image">
                  <img src={testimonialImg} alt="image" />
                </div>
                <h5 className="text">Sara Williams</h5>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </section>;
};
export default Testimonial;