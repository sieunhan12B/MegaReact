import { useEffect } from 'react';
import testimonial1 from '../assets/img/testimonial1.png';
import testimonial2 from '../assets/img/testimonial2.png';
import testimonial3 from '../assets/img/testimonial3.png';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Clients = () => {
  useEffect(() => {
    const owl5 = $('.owl-testimonial');
    owl5.owlCarousel({
      items: 1,
      dots: true,
      loop: true,
      autoplay: true,
      responsiveClass: true,
      center: true,
      responsive: {
        0: {
          items: 1
        },
        760: {
          items: 1
        },
        1000: {
          items: 3
        }
      }
    });
  }, []);
  return <section className="our-clients" id="testimonials">
      <Container>
        <Row className="wow fadeInUp" data-wow-duration="1.5s">
          <Col xs={12} className="text-center">
            <div className="heading-area">
              <span className="sub-heading d-block">Awesome Reviews</span>
              <h2 className="heading">Customers Loves It</h2>
            </div>
          </Col>
          <div className="owl-testimonial owl-carousel owl-theme">
            <div className="item">
              <div className="testimonial-box">
                <div className="quote_box">
                  <i className="fas fa-quote-right quote" />
                </div>
                <p className="info infot_margin text">Proin sagittis elementum odio, sed blandit sapien mattis sed. Mauris ut scelerisque risus. Donec pretium nulla ullamcorper sem maximus, et vulputate sem malesuada.</p>
                <div className="testimonial_img">
                  <img src={testimonial1} alt="testimonial picture" />
                </div>
                <div className="text1">
                  <p className="testimonial_name">David Raleway</p>
                  <p className="info text-red">Business</p>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimonial-box">
                <div className="quote_box">
                  <i className="fas fa-quote-right quote" />
                </div>
                <p className="text info infot_margin">Proin sagittis elementum odio, sed blandit sapien mattis sed. Mauris ut scelerisque risus. Donec pretium nulla ullamcorper sem maximus, et vulputate sem malesuada.</p>
                <div className="testimonial_img">
                  <img src={testimonial2} alt="testimonial picture" />
                </div>
                <div className="text1">
                  <p className="testimonial_name">Kate Marasisa</p>
                  <p className="info text-red">Illustrator</p>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimonial-box">
                <div className="quote_box">
                  <i className="fas fa-quote-right quote" />
                </div>
                <p className="text info infot_margin">Proin sagittis elementum odio, sed blandit sapien mattis sed. Mauris ut scelerisque risus. Donec pretium nulla ullamcorper sem maximus, et vulputate sem malesuada.</p>
                <div className="testimonial_img">
                  <img src={testimonial3} alt="testimonial picture" />
                </div>
                <div className="text1">
                  <p className="testimonial_name">Sam Billings</p>
                  <p className="info text-red">Business</p>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimonial-box">
                <div className="quote_box">
                  <i className="fas fa-quote-right quote" />
                </div>
                <p className="info infot_margin">Proin sagittis elementum odio, sed blandit sapien mattis sed. Mauris ut scelerisque risus. Donec pretium nulla ullamcorper sem maximus, et vulputate sem malesuada.</p>
                <div className="testimonial_img">
                  <img src={testimonial1} alt="testimonial picture" />
                </div>
                <div className="text1">
                  <p className="testimonial_name">Daniel Bryan</p>
                  <p className="info text-red">Illustrator</p>
                </div>
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </section>;
};
export default Clients;