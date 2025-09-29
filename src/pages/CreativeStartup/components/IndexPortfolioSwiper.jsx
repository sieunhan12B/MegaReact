import { useEffect } from 'react';
import test1Img from '../assets/img/test1.jpg';
import test2Img from '../assets/img/test2.jpg';
import "@vendor/js/owl.carousel.min.js";
import { Col, Container, Row } from 'react-bootstrap';
const IndexPortfolioSwiper = () => {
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
  return <div className="testimonial-sec padding-top position-relative" id="testimonial-sec">
      <div className="right-overlay" />
      <Container>
        <div className="testimonial-area padding-top padding-bottom">
          <Container>
            <Row>
              <Col xs={12} lg={5} className="d-flex justify-content-center align-items-center text-center text-lg-left">
                <div className="testimonial-details wow fadeInLeft">
                  <h4 className="heading">SATISFIED <span>CUSTOMERS</span></h4>
                  <p className="text">
                    Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.
                  </p>
                </div>
              </Col>
              <Col xs={12} lg={6} className="offset-lg-1">
                <div className="testimonial-carousel wow fadeInRight">
                  <div className="testimonial-box owl-carousel owl-theme">
                    <div className="item text-center">
                      <div className="icon-holder">
                        <i className="fas fa-quote-right" />
                      </div>
                      <p className="text">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus.
                      </p>
                      <div className="img-holder">
                        <img src={test1Img} />
                      </div>
                      <h4 className="user-name">Sara Williams</h4>
                    </div>
                    <div className="item text-center">
                      <div className="icon-holder">
                        <i className="fas fa-quote-right" />
                      </div>
                      <p className="text">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna laoreet tellus, eu euismod dolor enim et mi. In at tempor purus.
                      </p>
                      <div className="img-holder">
                        <img src={test2Img} />
                      </div>
                      <h4 className="user-name">Julia Miltese</h4>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </Container>
    </div>;
};
export default IndexPortfolioSwiper;