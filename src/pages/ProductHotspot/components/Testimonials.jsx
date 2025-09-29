import { useEffect } from 'react';
import testimonial1 from '../assets/images/testimonial-1.png';
import testimonial2 from '../assets/images/testimonial-2.png';
import testimonial3 from '../assets/images/testimonial-3.png';
import testimonial4 from '../assets/images/testimonial-4.png';
import "@vendor/css/owl.carousel.min.css";
import { Col, Container, Row } from 'react-bootstrap';
const Testimonials = () => {
  function owlCarousel() {
    $('#testimonial-carousal').owlCarousel({
      loop: true,
      margin: 10,
      nav: false,
      dots: false,
      autoplay: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 2
        },
        1000: {
          items: 3
        }
      }
    });
  }
  useEffect(() => {
    owlCarousel();
  }, []);
  return <section className="section slide4 reviews" id="reviews">
      <Container className="expand-container">
        <Row className="align-items-center mb-3 mb-md-5 section-heading">
          <Col xs={12} className="section3zoom text-center wow" data-wow-delay=".8s">
            <h4 className="main-font">Best in Business</h4>
            <h2 className="main-font main-color">Happy Customers</h2>
          </Col>
        </Row>

        <div id="testimonial-carousal" className="owl-carousel owl-theme testimonial-owl text-center wow fadeIn" data-wow-delay="300ms">

          <div className="item review-zoom1In wow" data-wow-delay=".2s">
            <div className="icon-quotes mb-4">
              <i className="fas fa-quote-left" />
            </div>
            <div className="description">
              <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc mauris arcu.</p>
            </div>
            <div className="testimonial-img mt-4">
              <img src={testimonial1} alt="student img" />
            </div>
            <div className="testimonial-tittle mt-3 mb-3">
              <h3 className="mb-0 text-grey alt-font">David Miller</h3>
            </div>
          </div>

          <div className="item review-zoom2In wow" data-wow-delay=".4s">
            <div className="icon-quotes mb-4">
              <i className="fas fa-quote-left" />
            </div>
            <div className="description">
              <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div className="testimonial-img mt-4">
              <img src={testimonial2} alt="student img" />
            </div>
            <div className="testimonial-tittle mt-3 mb-3">
              <h3 className="mb-0 text-grey alt-font">Alex Jackson</h3>
            </div>
          </div>

          <div className="item review-zoom3In wow" data-wow-delay=".6s">
            <div className="icon-quotes mb-4">
              <i className="fas fa-quote-left" />
            </div>
            <div className="description">
              <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc mauris arcu.</p>
            </div>
            <div className="testimonial-img mt-4">
              <img src={testimonial3} alt="student img" />
            </div>
            <div className="testimonial-tittle mt-3 mb-3">
              <h3 className="mb-0 text-grey alt-font">Mark Anthony</h3>
            </div>
          </div>

          <div className="item review-zoom4In wow" data-wow-delay=".8s">
            <div className="icon-quotes mb-4">
              <i className="fas fa-quote-left" />
            </div>
            <div className="description">
              <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div className="testimonial-img mt-4">
              <img src={testimonial4} alt="student img" />
            </div>
            <div className="testimonial-tittle mt-3 mb-3">
              <h3 className="mb-0 text-grey alt-font">Kelly Smith</h3>
            </div>
          </div>
        </div>
      </Container>
    </section>;
};
export default Testimonials;