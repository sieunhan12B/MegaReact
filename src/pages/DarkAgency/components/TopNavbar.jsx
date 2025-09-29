import { useEffect } from 'react';
import logoImg from '../assets/img/logo.png';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const TopNavbar = () => {
  useEffect(() => {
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
      }), $(".side-menu .navbar-nav .nav-link").on("click", function () {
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
  }, []);
  return <header id="home">
      <div className="inner-header">
        <div>
          <Row className="no-gutters">
            <Col xs={4} lg={4} className="d-flex align-items-center">
              <Link to="" className="sidemenu_btn link" id="sidemenu_toggle">
                <span />
                <span />
                <span />
              </Link>
            </Col>
            <Col xs={4} lg={4} className="d-flex justify-content-center">
              <Link className="navbar-brand" to="/dark-agency">
                <img src={logoImg} alt="logo" />
              </Link>
            </Col>
            <Col xs={4} lg={4} className="d-flex justify-content-end align-items-center">
              <a href="#contact-sec" className="scroll btn btn-main rounded-pill">Get a Quote</a>
            </Col>
          </Row>
        </div>
      </div>
      <div className="side-menu hidden side-menu-opacity">
        <div className="bg-overlay" />
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <Container>
            <Row className="w-100 side-menu-inner-content">
              <Col xs={12} lg={8} className="offset-lg-2 nav-icon">
                <nav className="navbar navbar-nav">
                  <div className="side-nav-menu">
                    <a className="nav-link home active anim-text-white" href="#home ">Home</a>
                    <a className="nav-link scroll anim-text-white" href="#services-sec">About</a>
                    <a className="nav-link scroll anim-text-white" href="#portfolio-sec">Portfolio</a>
                    <a className="nav-link scroll anim-text-white" href="#testimonial-sec">Reviews</a>
                    <a className="nav-link scroll anim-text-white" href="#contact-sec">Contact
                      <span /><span /><span /></a>
                    <span className="menu-line link"><i aria-hidden="true">/</i></span>
                  </div>
                </nav>
              </Col>
              <div className="side-menu-footer">
                <div className="social-icons">
                  <span><a href="#" className="fb"><i className="fab fa-facebook-f" /></a></span>
                  <span><a href="#" className="twit"><i className="fab fa-twitter" /></a></span>
                  <span><a href="#" className="in"><i className="fab fa-linkedin-in" /></a></span>
                  <span><a href="#" className="insta"><i className="fab fa-instagram" /></a></span>
                </div>
                <p className="copywrite text-right">© {new Date().getFullYear()} Megaone</p>
              </div>
            </Row>
          </Container>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default TopNavbar;