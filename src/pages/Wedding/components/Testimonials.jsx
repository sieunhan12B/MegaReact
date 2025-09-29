import { useEffect } from 'react';
import t1Img from '../assets/img/t1.jpg';
import t2Img from '../assets/img/t2.jpg';
import t3Img from '../assets/img/t3.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Testimonials = () => {
  useEffect(() => {
    $('.testimonial-card').owlCarousel({
      loop: true,
      margin: 20,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 40000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
          dots: false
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
  return <div className="testimonial-sec" id="testimonial-sec">
      <Container>
        <Row>
          <Col xs={12} className="text-center testimonial-heading">
            <span className="sub-heading">Join the event</span>
            <h4 className="large-heading">Our Friends Reviews</h4>
            <span className="fly-line" />
          </Col>
        </Row>
        <div className="testimonial-card owl-carousel owl-theme">
          <div className="item text-center">
            <div className="testimonial-review">
              <div className="image-holder">
                <img src={t1Img} alt="testimonial-img" />
              </div>
              <div className="client-info media-body">
                <h5 className="client-name mt-0">- MARK ALAN -</h5>
                <p className="client-designation">Groomsmen</p>
              </div>
              <div className="review-detail">
                <p className="text-des">Lorem ipsum is simply dummy text of the printing and type setting. Lorem Ipsum has been the industry’s is dummy. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
                <ul className="test-review">
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="item text-center">
            <div className="testimonial-review">
              <div className="image-holder">
                <img src={t2Img} alt="testimonial-img" />
              </div>
              <div className="client-info media-body">
                <h5 className="client-name mt-0">- KAM ROSE-</h5>
                <p className="client-designation">Bridesmaid</p>
              </div>
              <div className="review-detail">
                <p className="text-des">Lorem ipsum is simply dummy text of the printing and type setting. Lorem Ipsum has been the industry’s is dummy. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
                <ul className="test-review">
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="item text-center">
            <div className="testimonial-review">
              <div className="image-holder">
                <img src={t3Img} alt="testimonial-img" />
              </div>
              <div className="client-info media-body">
                <h5 className="client-name mt-0">- JOE MARTIN -</h5>
                <p className="client-designation">Groomsmen</p>
              </div>
              <div className="review-detail">
                <p className="text-des">Lorem ipsum is simply dummy text of the printing and type setting. Lorem Ipsum has been the industry’s is dummy. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
                <ul className="test-review">
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                  <li><a href="#"><i className="las la-star" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>;
};
export default Testimonials;