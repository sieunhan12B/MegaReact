import { useEffect, useRef } from 'react';
import logoImg from '../assets/img/logo.png';
import logoWhite from '../assets/img/logo-white.png';
import { Col, Collapse, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  const sidemenuToggleRef = useRef(null);
  useEffect(() => {
    $('.side-menu').removeClass('hidden');
    if (sidemenuToggleRef.current) {
      $("#sidemenu_toggle").on("click", function () {
        $(".side-menu").removeClass("side-menu-opacity");
        $(".pushwrap").toggleClass("active");
        $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
      }), $("#close_side_menu").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
        setTimeout(function () {
          $(".side-menu").addClass("side-menu-opacity");
        }, 500);
      }), $(".side-nav .navbar-nav .nav-link").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
        setTimeout(function () {
          $(".side-menu").addClass("side-menu-opacity");
        }, 500);
      }), $("#btn_sideNavClose").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
        setTimeout(function () {
          $(".side-menu").addClass("side-menu-opacity");
        }, 500);
      });
    }
    $(function () {
      $(document).scroll(function () {
        const $nav = $(".navbar-fixed-top");
        const scrollTop = $(this).scrollTop();
        const height = $nav.height();
        if (scrollTop && height) $nav.toggleClass('scrolled', scrollTop > height);
      });
    });
  }, []);
  return <header className="navigation-bar">
      <nav className="navbar navbar-expand-lg fixed-top navbar-fixed-top">
        <Container>
          <a className="navbar-brand scroll" href="#home">
            <img src={logoImg} alt="logo" />
          </a>
          <Collapse className="navbar-collapse">
            <ul className="navbar-nav">
              <li className="nav-item  active">
                <a className="nav-link scroll" href="#home">HOME</a>
              </li>
              <li className="nav-item">
                <a className="nav-link  scroll" href="#about">ABOUT</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#gallery">GALLERY</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#testimonials">REVIEWS</a>
              </li>
              <li className=" nav-item nav-btn">
                <a className="btn button btn-rounded pink-btn btn-hvr-black scroll" href="#contact">GET IN TOUCH</a>
              </li>
            </ul>
          </Collapse>
        </Container>
        <Link ref={sidemenuToggleRef} to="" className="sidemenu_btn link" id="sidemenu_toggle">
          <span />
          <span />
          <span />
        </Link>
      </nav>
      <div className="side-menu hidden side-menu-opacity">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <Container>
            <Row className="side-menu-inner-content">
              <Col xs={12} className="d-flex justify-content-center align-items-center text-center">
                <a className="logo-image" href="#home">
                  <img src={logoWhite} alt="logo" /></a>
              </Col>
              <Col xs={12} lg={8} className="text-center text-lg-left">
                <nav className="side-nav w-100">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#home">Home</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#about">About</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#gallery">Gallery</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#testimonials">Reviews</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#contact">Get in Touch</a>
                    </li>
                  </ul>
                </nav>
              </Col>
              <Col xs={12} lg={4} className="d-flex align-items-center text-center text-lg-left">
                <div className="side-footer text-white w-100">
                  <div className="menu-company-details">
                    <span>+1 631 123 4567</span>
                    <span>email@website.com</span>
                  </div>
                  <ul className="social-icons-simple">
                    <li><a className="icon-hovr" href=""><i className="fab fa-facebook-f" /> </a> </li>
                    <li><a className="icon-hovr" href=""><i className="fab fa-twitter" /> </a> </li>
                    <li><a className="icon-hovr" href=""><i className="fab fa-youtube" /> </a> </li>
                    <li><a className="icon-hovr" href=""><i className="fab fa-instagram" /> </a> </li>
                  </ul>
                  <p className="text-white">© {new Date().getFullYear()} MegaOne.<br /> Made With Love by Coderthemes</p>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default NavigationBar;