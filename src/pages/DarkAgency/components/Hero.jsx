import { useEffect } from 'react';
import banner1 from '../assets/img/banner.jpg';
import banner2 from '../assets/img/banner-2.jpg';
import banner3 from '../assets/img/banner-3.jpg';
import "@vendor/css/owl.carousel.min.css";
import "@vendor/js/owl.carousel.min.js";
import { Col, Container, Row } from 'react-bootstrap';
const Hero = () => {
  useEffect(() => {
    $('.slider-carousel').owlCarousel({
      loop: true,
      margin: 10,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: true,
      smartSpeed: 450,
      autoplayTimeout: 3000,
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
  return <section className="main">
      <Container fluid>
        <Row className="no-gutters">
          <Col xs={12} lg={3} className="align-items-center justify-content-end nav-icon d-none d-lg-flex">
            <nav className="navbar navbar-nav">
              <div className="side-nav-menu ml-auto wow slideInLeft" data-wow-delay=".5s">
                <a className="nav-link home active anim-text-white" href="#home">Home</a>
                <a className="nav-link scroll anim-text-white" href="#services-sec">About</a>
                <a className="nav-link scroll anim-text-white" href="#portfolio-sec">Portfolio</a>
                <a className="nav-link scroll anim-text-white" href="#testimonial-sec">Reviews</a>
                <a className="nav-link scroll anim-text-white" href="#contact-sec">Contact
                  <span /><span /><span /></a>
                <span className="menu-line link"><i aria-hidden="true">/</i></span>
              </div>
            </nav>
            <div className="sidenav-bottom">
              <div className="social-icons">
                <span><a href="#" className="fb"><i className="fab fa-facebook-f" /></a></span>
                <span><a href="#" className="twit"><i className="fab fa-twitter" /></a></span>
                <span><a href="#" className="in"><i className="fab fa-linkedin-in" /></a></span>
                <span><a href="#" className="insta"><i className="fab fa-instagram" /></a></span>
              </div>
              <p className="copywrite text-right">© {new Date().getFullYear()} Megaone</p>
            </div>
          </Col>
          <Col xs={12} lg={9} className="img-area">
            <div className="slider-carousel owl-carousel owl-theme wow slideInRight" data-wow-delay=".5s">
              <div className="slider-img position-relative item">
                <div className="bg-overlay bg-black opacity-2" />
                <img src={banner1} alt="slider-img" />
              </div>
              <div className="slider-img position-relative item">
                <div className="bg-overlay bg-black opacity-2" />
                <img src={banner2} alt="slider-img" />
              </div>
              <div className="slider-img position-relative item">
                <div className="bg-overlay bg-black opacity-2" />
                <img src={banner3} alt="slider-img" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Hero;