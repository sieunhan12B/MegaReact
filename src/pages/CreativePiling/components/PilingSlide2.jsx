import { useEffect } from 'react';
import '@vendor/js/owl.carousel.min.js';
import '@vendor/css/owl.carousel.min.css';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide2 = () => {
  useEffect(() => {
    $("#services_slider").owlCarousel({
      items: 1,
      dots: true,
      nav: false,
      loop: true,
      mouseDrag: false,
      animateOut: 'fadeOut',
      animateIn: 'fadeIn',
      autoplay: true,
      autoplayTimeout: 5000
    });
    $('#services_slider .owl-dot').addClass('link');
  }, []);
  return <section className="section bg-services" id="page2">
      <div className="bg-overlay bg-black opacity-4" />
      <Container className="h-100">
        <Row className="h-100">
          <Col md={6} className="offset-md-6 my-auto">
            <div id="services_slider" className="owl-carousel owl-theme">
              <div className="services-item item text-center text-md-right">
                <div className="services-icon per-slide">
                  <i className="lni-cup wow fadeInUp" />
                </div>
                <h1 className="mb-4 text-white per-slide wow fadeInRight font-weight-light shining-text">Creative Designs</h1>
                <div className="testimonial-line wow fadeInRight" />
                <p data-aos="fade-left" className="mb-5 per-slide text-white wow fadeInLeft">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit</p>
              </div>
              <div className="services-item item text-center text-md-right">
                <div className="services-icon per-slide">
                  <i className="lni-world wow fadeInUp" />
                </div>
                <h1 className="mb-4 text-white per-slide wow fadeInRight font-weight-light shining-text">MegaOne Publicity</h1>
                <div className="testimonial-line wow fadeInRight" />
                <p data-aos="fade-left" className="mb-5 per-slide text-white wow fadeInLeft">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour,</p>
              </div>
              <div className="services-item item text-center text-md-right">
                <div className="services-icon per-slide">
                  <i className="lni-emoji-smile wow fadeInUp" />
                </div>
                <h1 className="mb-4 text-white per-slide wow fadeInRight font-weight-light shining-text">Happy Clients</h1>
                <div className="testimonial-line wow fadeInRight" />
                <p data-aos="fade-left" className="mb-5 per-slide text-white wow fadeInLeft"> I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a teachings of the great explorer of the truth,</p>
              </div>
              <div className="services-item item text-center text-md-right">
                <div className="services-icon per-slide">
                  <i className="lni-anchor wow fadeInUp" />
                </div>
                <h1 className="mb-4 text-white per-slide wow fadeInRight font-weight-light shining-text">Work Globaly</h1>
                <div className="testimonial-line wow fadeInRight" />
                <p data-aos="fade-left" className="mb-5 per-slide text-white wow fadeInLeft">The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide2;