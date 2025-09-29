import { useEffect } from 'react';
import logoOrange from '../assets/img/logo-orange.png';
import bannerProductImg from '../assets/img/banner-product.png';
import '../assets/css/tootik.min.css';
import '@vendor/js/morphext.min.js';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const HeroBanner = () => {
  useEffect(() => {
    if ($(".js-rotating").length) {
      $(".js-rotating").Morphext({
        // The [in] animation type. Refer to Animate.css for a list of available animations.
        animation: "flipInX",
        // An array of phrases to rotate are created based on this separator. Change it if you wish to separate the phrases differently (e.g. So Simple | Very Doge | Much Wow | Such Cool).
        separator: ",",
        // The delay between the changing of each phrase in milliseconds.
        speed: 4000,
        complete: function () {
          // Called after the entrance animation is executed.
        }
      });
    }
  }, []);
  return <section className="banner" id="banner">
      <Container fluid>
        <Row className="banner-row">
          <Col xs={12} className="d-flex justify-content-center align-items-center text-center">
            <div className="banner-text-left wow fadeIn" data-wow-duration=".4s" data-wow-delay=".5s">
              <Link to="/product-dark" title="Logo" className="logo">
                <img src={logoOrange} alt="logo" className="logo-white" />
              </Link>
              <p>World’s Best Product</p>
              <h1><span className="js-rotating">Smart,Unique,Perfect</span> Watch</h1>
            </div>
          </Col>
        </Row>
      </Container>
      <div className="image-holder1">
        <img src={bannerProductImg} className="wow fadeIn header-image-1" data-wow-duration=".8s" data-wow-delay="1s" alt="sofa" />
      </div>
      <div className="marker1 circle1fade wow slideInLeft" data-wow-delay="1.5s">
        <span data-tootik="Water-Resistant" data-tootik-conf="top dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker2 circle2fade wow slideInLeft" data-wow-delay="2s">
        <span data-tootik="Scratch-Resistant" data-tootik-conf="bottom dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker3 circle2fade wow slideInLeft" data-wow-delay="2.5s">
        <span data-tootik="Ultra-Thin" data-tootik-conf="top dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker4 circle2fade wow slideInLeft" data-wow-delay="3s">
        <span data-tootik="High-Tech Ceramic" data-tootik-conf="top dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker5 circle2fade wow slideInRight" data-wow-delay="1.5s">
        <span data-tootik="Plasma-Treated" data-tootik-conf="top dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker6 circle2fade wow slideInRight" data-wow-delay="2s">
        <span data-tootik="Date Window" data-tootik-conf="bottom dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
      <div className="marker7 circle2fade wow slideInRight" data-wow-delay="2.5s">
        <span data-tootik="SuperLuminova" data-tootik-conf="top dark square shadow">
          <a href="">
            <span className="animated-circle position-relative" />
          </a>
        </span>
      </div>
    </section>;
};
export default HeroBanner;