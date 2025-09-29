import { useEffect } from 'react';
import testimonialImg from '../assets/img/testimonial-img.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Row } from 'react-bootstrap';
const TestimonialsSwiper = () => {
  useEffect(() => {
    $('.owl-testimonial').owlCarousel({
      items: 3,
      loop: true,
      center: false,
      nav: false,
      dots: true,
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
  return <section id="testimonial" className="testimonial">
      <Row className="bg-dark-1">
        <Col xs={12} lg={8}>
          <img src={testimonialImg} alt="image" />
        </Col>
        <Col xs={12} lg={4} className="pl-4 pl-md-0 d-flex justify-content-center align-items-center text-center text-lg-left">
          <div className="owl-testimonial owl-carousel owl-theme ">
            <div className="item">
              <p className="heading-large text-white">"Lorem ipsum dolor sit amet, consectetuer adipiscing elit diam, sed diam
                nonummy nibh euismod tincidunt until laoreet."</p>
              <div className="rating">
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
              </div>
            </div>
            <div className="item">
              <p className="heading-large text-white">"Lorem ipsum dolor sit amet, consectetuer adipiscing elit diam, sed diam
                nonummy nibh euismod tincidunt until laoreet."</p>
              <div className="rating">
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
              </div>
            </div>
            <div className="item">
              <p className="heading-large text-white">"Lorem ipsum dolor sit amet, consectetuer adipiscing elit diam, sed diam
                nonummy nibh euismod tincidunt until laoreet."</p>
              <div className="rating">
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
                <i className="las la-star rating-star" />
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </section>;
};
export default TestimonialsSwiper;