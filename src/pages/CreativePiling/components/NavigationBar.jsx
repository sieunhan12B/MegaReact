import { useEffect } from 'react';
import logoWhite from '../assets/images/logo-white.png';
import { Container } from 'react-bootstrap';
const NavigationBar = () => {
  useEffect(() => {
    if ($("#sidemenu_toggle").length) {
      $("#sidemenu_toggle").on("click", function () {
        $(".side-nav-btn").addClass("active");
        $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
      }), $(".side-nav .navbar-nav .nav-link").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $(".side-nav-btn").removeClass("active");
      }), $("#btn_sideNavClose").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $(".side-nav-btn").removeClass("active");
      });
    }
  }, []);
  return <header>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-standard">
        <Container fluid>
          <a href="#page1" title="Logo" className="link logo scroll">
            <img src={logoWhite} className="logo-dark" alt="logo" />
          </a>
          <div className="side-nav-btn animated-wrap" id="sidemenu_toggle">
            <div className="animated-element">
              <span />
              <span />
              <span />
            </div>
          </div>
        </Container>
      </nav>
      <div className="side-menu">
        <div className="inner-wrapper">
          <span className="btn-close link" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav">
            <ul className="navbar-nav" id="side-menu">
              <li className="nav-item">
                <a className="nav-link link" href="#page1">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link" href="#page2">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link" href="#page3">Team</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link" href="#page4">About Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link" href="#page5">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link" href="#page6">Contact</a>
              </li>
            </ul>
          </nav>
          <div className="side-footer text-white w-100">
            <ul className="social-icons-simple">
              <li className="animated-wrap"><a href="" className="animated-element"><i className="fab fa-facebook-f" aria-hidden="true" /></a> </li>
              <li className="animated-wrap"><a href="" className="animated-element"><i className="fab fa-twitter" aria-hidden="true" /></a> </li>
              <li className="animated-wrap"><a href="" className="animated-element"><i className="fab fa-linkedin-in" aria-hidden="true" /></a> </li>
              <li className="animated-wrap"><a href="" className="animated-element"><i className="fab fa-instagram" aria-hidden="true" /></a> </li>
            </ul>
            <p className="whitecolor">© 2018 MegaOne. Made With Love by <a className="web-link text-white" href="https://coderthemes.com/" target="_blank">Coderthemes</a></p>
          </div>
        </div>
      </div>
      <div className="slider-social d-md-block d-none">
        <ul className="list-unstyled">
          <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-facebook-f" aria-hidden="true" /></a></li>
          <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-twitter" aria-hidden="true" /></a></li>
          <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-linkedin-in" aria-hidden="true" /></a></li>
          <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-instagram" aria-hidden="true" /></a></li>
        </ul>
      </div>
    </header>;
};
export default NavigationBar;