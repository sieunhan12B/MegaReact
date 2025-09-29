import { useEffect } from 'react';
import client1 from '../assets/img/client1.jpg';
import client2 from '../assets/img/client2.jpg';
import client3 from '../assets/img/client3.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const TestimonialSlider = () => {
  useEffect(() => {
    const windowWidth = $(window).width();
    if (windowWidth && windowWidth > 992) {
      $(".parallax").parallaxie({
        speed: 0.55,
        offset: 0
      });
    }
    $('.testimonial-two').owlCarousel({
      loop: true,
      smartSpeed: 500,
      responsiveClass: true,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayHoverPause: true,
      autoplayTimeout: 3000,
      responsive: {
        0: {
          items: 1,
          margin: 30
        },
        480: {
          items: 1,
          margin: 30
        },
        992: {
          items: 1,
          margin: 30
        }
      }
    });
  }, []);
  return <section id="client" className="parallax bg-img2">
      <div className="bg-overlay bg-black opacity-6" />
      <Container>
        <Row>
          <Col lg={6} className="offset-lg-3 wow fadeInRight">
            <div className="owl-carousel owl-theme testimonial-two">
              <div className="testimonial-item">
                <p className="testimonial-para"> Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus. </p>
                <div className="testimonial-post">
                  <a href="" className="post"><img src={client1} alt="image" /></a>
                  <div className="text-content">
                    <h5>Janey Williams</h5>
                    <p className="mb-0">Coach</p>
                    <div className="rating">
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-item">
                <p className="testimonial-para"> Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus. </p>
                <div className="testimonial-post">
                  <a href="" className="post"><img src={client2} alt="image" /></a>
                  <div className="text-content">
                    <h5>Glen Jarret</h5>
                    <p className="m-0">Manager </p>
                    <div className="rating">
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-item">
                <p className="color-black testimonial-para mb-15px"> Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus. </p>
                <div className="testimonial-post">
                  <a href="" className="post"><img src={client3} alt="image" /></a>
                  <div className="text-content">
                    <h5>Kate Lawrence</h5>
                    <p className="m-0">CEO</p>
                    <div className="rating">
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                      <i className="lni-star-filled" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default TestimonialSlider;