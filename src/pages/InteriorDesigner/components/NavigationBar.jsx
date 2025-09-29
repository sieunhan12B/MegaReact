import { useEffect } from 'react';
import logo from '../assets/images/logo.png';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  useEffect(() => {
    $('.side-menu').removeClass('hidden');
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 260) {
        $('header').addClass('header-appear');
      } else {
        $('header').removeClass('header-appear');
      }
    });
    $(".scroll").on("click", function (event) {
      event.preventDefault();
      const offset = $(this.hash).offset();
      if (offset) {
        $("html,body").animate({
          scrollTop: offset.top - 80
        }, 1200);
      }
    });
    if ($("#sidemenu_toggle").length) {
      $("#sidemenu_toggle").on("click", function () {
        $(".pushwrap").toggleClass("active");
        $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
      }), $("#close_side_menu").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
      }), $(".side-nav .navbar-nav .nav-link").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
      }), $("#btn_sideNavClose").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
      });
    }
  }, []);
  return <header>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
        <Link to="" className="sidemenu_btn" id="sidemenu_toggle">
          <span />
          <span />
          <span />
        </Link>
        <Container fluid>
          <Link to="/interior-designer" title="Logo" className="logo">
            <img src={logo} alt="logo" className="logo-dark ml-lg-5 mr-lg-2" />
          </Link>
          <div className="collapse navbar-collapse " id="megaone">
            <div className="navbar-nav mr-auto">
              <a className="nav-link scroll" href="#banner">Home</a>
              <a className="nav-link scroll" href="#about">About</a>
              <a className="nav-link scroll" href="#company-portfolio-section">Portfolio</a>
              <a className="nav-link scroll" href="#testimonial">Clients</a>
              <a className="nav-link scroll" href="#blog">Blog</a>
              <a className="nav-link scroll" href="#contact">Contact</a>
            </div>
          </div>
          <div className="nav-social text-white d-flex justify-content-center">
            <ul className="social-icons-simple">
              <li><a className="facebook-bg-hvr" href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a className="twitter-bg-hvr" href=""><i className="fab fa-twitter" /> </a> </li>
              <li><a className="linkedin-bg-hvr" href=""><i className="fab fa-linkedin-in" /> </a> </li>
              <li><a className="instagram-bg-hvr" href=""><i className="fab fa-instagram" /> </a> </li>
            </ul>
          </div>
        </Container>
      </nav>
      <div className="side-menu hidden">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav w-100">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link scroll" href="#banner">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#company-portfolio-section">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#testimonial">Clients</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#blog">Blog</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <div className="side-footer text-white w-100">
            <ul className="social-icons-simple">
              <li><a className="facebook-bg-hvr" href=""><i className="fab fa-facebook-f" /></a></li>
              <li><a className="twitter-bg-hvr" href=""><i className="fab fa-twitter" /></a></li>
              <li><a className="linkedin-bg-hvr" href=""><i className="fab fa-linkedin-in" /></a></li>
              <li><a className="instagram-bg-hvr" href=""><i className="fab fa-instagram" /></a></li>
            </ul>
            <p className="sidemenu-des">© {new Date().getFullYear()} MegaOne. Made With Love by <span className="d-inline d-lg-block"> Coderthemes</span></p>
          </div>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default NavigationBar;