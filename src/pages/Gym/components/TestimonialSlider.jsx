import { useEffect } from 'react';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const TestimonialSlider = () => {
  useEffect(() => {
    $("#testimonial-quote-nav").owlCarousel({
      items: 1,
      autoplay: 2500,
      autoplayHoverPause: true,
      mouseDrag: true,
      loop: true,
      margin: 30,
      animateIn: "fadeIn",
      animateOut: "fadeOut",
      dots: true,
      dotsContainer: "#owl-thumbs",
      nav: true,
      navText: ["<i class='fa fa-arrow-left'></i>", "<i class='fa fa-arrow-right'></i>"],
      responsive: {
        1280: {
          items: 1
        },
        600: {
          items: 1
        },
        320: {
          items: 1
        }
      }
    });
  }, []);
  return <section className="padding bg-testimonial">
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12 text-center">
            <div className="text-white heading_space wow fadeInUp" data-wow-delay="300ms">
              <span>people love us</span>
              <h2 className="text-white ">HAPPY CLIENTS</h2>
            </div>
          </Col>
        </Row>
        <div id="testimonial-quote-nav" className="owl-carousel">
          <div className="item">
            <div className="testimonial-content">
              <div className="testimonial-para">
                <p>We have a number of different teams within our agency that specialise in different areas of
                  business so you can be sure that you won’t receive a generic service and although we can’t boast
                  years and years of service we can ensure you that is a good thing in this industry. </p>
              </div>
              <div className="name-city"><span>john smith - New York City </span></div>
              <div className="rating">
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
              </div>
            </div>
          </div>
          <div className="item">
            <div className="testimonial-content">
              <div className="testimonial-para">
                <p>We have a number of different teams within our agency that specialise in different areas of
                  business so you can be sure that you won’t receive a generic service and although we can’t boast
                  years and years of service we can ensure you that is a good thing in this industry. </p>
              </div>
              <div className="name-city"><span>john smith - New York City </span></div>
              <div className="rating">
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
              </div>
            </div>
          </div>
          <div className="item">
            <div className="testimonial-content">
              <div className="testimonial-para">
                <p>We have a number of different teams within our agency that specialise in different areas of
                  business so you can be sure that you won’t receive a generic service and although we can’t boast
                  years and years of service we can ensure you that is a good thing in this industry. </p>
              </div>
              <div className="name-city"><span>john smith - New York City </span></div>
              <div className="rating">
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>;
};
export default TestimonialSlider;