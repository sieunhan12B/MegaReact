import { useEffect } from 'react';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import testimonialImg1 from '../assets/images/testimonial-img-1.png';
import testimonialImg2 from '../assets/images/testimonial-img-2.png';
import testimonialImg3 from '../assets/images/testimonial-img-3.png';
import testimonialImg4 from '../assets/images/testimonial-img-4.png';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide5 = () => {
  useEffect(() => {
    $('#testimonial-carousal').owlCarousel({
      loop: true,
      margin: 120,
      nav: false,
      dots: true,
      autoplay: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 1
        },
        1000: {
          items: 2
        }
      }
    });
  }, []);
  return <section className="section slide6 testimonial-bg" id="testimonial">
      <Container>
        <Row className="pb-5 heading-row">
          <Col xs={12} md={7}>
            <h3 className="main-font text-uppercase"><span className="text-yellow d-block text-uppercase"> Customers </span> <span> love the work i do </span></h3>
            <p className="py-2 heading-row alt-font">Please look what my clients say about my exceptional work</p>
          </Col>
          <Col xs={12} md={5} className="text-md-right pt-4 pt-md-0">
            <h2 className="m-0 text-yellow main-font">200+</h2>
            <p className="alt-font">Clients Worldwide</p>
          </Col>
        </Row>
        <Row className="pt-3">
          <Col xs={12}>
            <div id="testimonial-carousal" className="testimonial-owl owl-carousel owl-theme">
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg1} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Sara Jones</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg2} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Ricky Clark</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg3} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Johnson Smith</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg4} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Ellie Joe</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg1} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Sara Jones</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg2} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Ricky Clark</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg3} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Johnson Smith</h4>
                </div>
              </div>
              <div className="item text-center">
                <div className="icon-quotes mb-4">
                  <i className="fas fa-quote-right" />
                </div>
                <div className="description">
                  <p className="text-grey paragraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus. </p>
                </div>
                <div className="testimonial-img mt-4">
                  <img src={testimonialImg4} />
                </div>
                <div className="testimonial-tittle mt-3 mb-3">
                  <h4 className="mb-0 text-yellow main-font font-weight-normal text-uppercase">Ellie Joe</h4>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide5;