import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/img/logo.png";
import logoBlack from "../assets/img/logo-black.png";
import { Col, Collapse, Container, Row } from 'react-bootstrap';
const NavigationBar = () => {
  useEffect(() => {
    $('.side-menu').removeClass('hidden');
    if ($("#sidemenu_toggle").length) {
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
    if ($(".scroll").length) {
      $(".scroll").on('click', function (event) {
        const hash = window.location.hash;
        if (hash !== "") {
          event.preventDefault();
          const offset = $(hash).offset();
          if (offset) {
            $('html, body').animate({
              scrollTop: offset.top - 0
            }, 500, function () {
              window.location.hash = hash;
            });
          }
        }
      });
    }
  }, []);
  return <header id="home">
      <div className="inner-header">

        <div className="color-lines row no-gutters">
          <Col xs={4} className="bg-red" />
          <Col xs={4} className="bg-purple" />
          <Col xs={4} className="bg-green" />
        </div>

        <div className="upper-nav">
          <Container>
            <Row>
              <Col xs={6}>
                <ul className="top-personal-info">
                  <li><a href="#"><i className="las la-phone" /> +1 631 123 4567</a></li>
                  <li><a href="#"><i className="las la-envelope" /> email@website.com</a></li>
                </ul>
              </Col>
              <Col xs={6} className="text-right">
                <ul className="top-social-links">
                  <li><a href="#" className="link-holder fb"><i className="lab la-facebook-f" /></a></li>
                  <li><a href="#" className="link-holder twit"><i className="lab la-twitter" /></a></li>
                  <li><a href="#" className="link-holder link-in"><i className="lab la-linkedin-in" /></a></li>
                  <li><a href="#" className="link-holder insta"><i className="lab la-instagram" /></a></li>
                </ul>
              </Col>
            </Row>
          </Container>
        </div>

        <div className="main-navigation">
          <Container>
            <Row>
              <Col xs={4} lg={3}>
                <Link className="navbar-brand simple-nav-logo" to="/creative-startup">
                  <img src={logo} alt="logo" />
                </Link>
                <Link className="navbar-brand fixed-nav-logo" to="/creative-startup">
                  <img src={logoBlack} alt="logo" />
                </Link>
              </Col>
              <Col xs={8} lg={9} className="simple-navbar">
                <nav className="navbar navbar-expand-lg">
                  <Collapse className="navbar-collapse">
                    <ul className="navbar-nav ml-auto">
                      <li className="nav-item active"><a className="nav-link home" href="#">HOME</a></li>
                      <li className="nav-item"><a className="nav-link scroll" href="#about-sec">ABOUT</a></li>
                      <li className="nav-item"><a className="nav-link scroll" href="#company-portfolio-section">PORTFOLIO</a></li>
                      <li className="nav-item"><a className="nav-link scroll" href="#testimonial-sec">CLIENTS</a></li>
                      <li className="nav-item"><a className="nav-link scroll" href="#blog-sec">BLOG</a></li>
                      <li className="nav-item"><a className="nav-link scroll" href="#contact-sec">CONTACT</a></li>
                    </ul>
                  </Collapse>
                </nav>
                <ul className="top-social-links fixed-nav-links">
                  <li><Link to="" className="link-holder fb"><i className="lab la-facebook-f" /></Link></li>
                  <li><Link to="" className="link-holder twit"><i className="lab la-twitter" /></Link></li>
                  <li><Link to="" className="link-holder link-in"><i className="lab la-linkedin-in" /></Link></li>
                  <li><Link to="" className="link-holder insta"><i className="lab la-instagram" /></Link></li>
                </ul>
              </Col>
            </Row>
          </Container>
        </div>

        <Link to="" className="sidemenu_btn" id="sidemenu_toggle">
          <span />
          <span />
          <span />
        </Link>
      </div>

      <div className="side-menu hidden side-menu-opacity">
        <div className="bg-overlay" />
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <Container>
            <Row className="w-100 side-menu-inner-content">
              <Col xs={12} className="d-flex justify-content-center align-items-center">
                <Link to="/creative-startup" className="navbar-brand"><img src={logo} alt="logo" /></Link>
              </Col>
              <Col xs={12} lg={8}>
                <nav className="side-nav w-100">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#home">HOME</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#about-sec">ABOUT</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#company-portfolio-section">PORTFOLIO</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#testimonial-sec">CLIENTS</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#blog-sec">BLOG</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#contact-sec">CONTACT</a>
                    </li>
                  </ul>
                </nav>
              </Col>
              <Col xs={12} lg={4} className="d-flex align-items-center">
                <div className="side-footer text-white w-100">
                  <div className="menu-company-details">
                    <span>+1 631 123 4567</span>
                    <span>email@website.com</span>
                  </div>
                  <ul className="social-icons-simple">
                    <li><Link className="facebook-text-hvr" to=""><i className="fab fa-facebook-f" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-twitter" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-youtube" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-instagram" /> </Link> </li>
                  </ul>
                  <p className="text-white">© {new Date().getFullYear()} MegaOne. Made With Love by Coderthemes</p>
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