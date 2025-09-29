import { Col, Row } from 'react-bootstrap';
import sliderImg from '../assets/images/slider-img.png';
const PilingSlide1 = () => {
  return <section className="section slide1 p-0" id="home">
      <div className="slider-area" id="slider-area">
        <Row className="align-items-center">
          <Col xs={12} lg={6} className="image-order">
            <div className="slider-image">
              <img src={sliderImg} alt="Slider-Image" />
            </div>
          </Col>
          <Col xs={12} lg={6} className="text-md-center text-lg-left">
            <div className="slider-content">
              <h1 className="main-font text-uppercase"><span className="slider-text px-2"> Hello, I am </span> <span className="d-block text-yellow"> Philip N Martin.</span></h1>
              <p className="pt-3 alt-font content-para">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.</p>
            </div>
          </Col>
        </Row>
        <div className="circle-one">
          <span data-tootik="About" data-tootik-conf="right dark square shadow">
            <a href="#about">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
        <div className="circle-two">
          <span data-tootik="Timeline" data-tootik-conf="left dark square shadow">
            <a href="#timeline">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
        <div className="circle-three">
          <span data-tootik="Portfolio" data-tootik-conf="top dark square shadow">
            <a href="#portfolio">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
        <div className="circle-four">
          <span data-tootik="Testimonials" data-tootik-conf="bottom dark square shadow">
            <a href="#testimonial">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
        <div className="circle-five">
          <span data-tootik="Contact" data-tootik-conf="bottom dark square shadow">
            <a href="#contact">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
      </div>
    </section>;
};
export default PilingSlide1;