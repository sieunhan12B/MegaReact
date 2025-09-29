import { useEffect } from 'react';
import logoBlack from '../assets/img/logo-black.png';
import logoWhite from '../assets/img/logo-white.png';
import '@vendor/js/jquery.appear.js';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  useEffect(() => {
    $('.side-menu.hidden').removeClass('hidden');
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 220) {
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
          scrollTop: offset.top - 60
        }, 1200);
      }
    });
    if ($("#sidemenu_toggle").length) {
      $("#sidemenu_toggle").on("click", () => {
        $(".pushwrap").toggleClass("active");
        $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
      }), $("#close_side_menu").on("click", () => {
        $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
      }), $(".side-nav .navbar-nav .nav-link").on("click", () => {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
      }), $("#btn_sideNavClose").on("click", () => {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
      });
    }
  }, []);
  return <header>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-box-round">
        <Container>
          <Link to="" title="Logo" className="logo scroll">
            <img src={logoWhite} alt="logo" className="logo-light default" />
            <img src={logoBlack} alt="logo" className="logo-dark" />
          </Link>
          <div className="collapse navbar-collapse" id="megaone">
            <div className="navbar-nav ml-auto">
              <a className="nav-link scroll" href="#home">Home</a>
              <a className="nav-link scroll" href="#creative">Creative</a>
              <a className="nav-link scroll" href="#social">Social</a>
              <a className="nav-link scroll" href="#seo">SEO</a>
              <a className="nav-link scroll" href="#marketing">Marketing</a>
              <a className="nav-link scroll" href="#agency">Innovative</a>
            </div>
          </div>
          <a href="" className="d-inline-block sidemenu_btn" id="sidemenu_toggle">
            <span />
            <span />
            <span />
          </a>
        </Container>
      </nav>
      <div className="side-menu hidden">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav w-100">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link scroll" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#creative">Creative</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#social">Social</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#seo">SEO</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#marketing">Marketing</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#agency">Innovative</a>
              </li>
            </ul>
          </nav>
          <div className="side-footer text-white w-100">
            <ul className="social-icons-simple">
              <li><a className="facebook-text-hvr" href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a className="instagram-text-hvr" href=""><i className="fab fa-instagram" /> </a> </li>
              <li><a className="twitter-text-hvr" href=""><i className="fab fa-twitter" /> </a> </li>
            </ul>
            <p className="text-white">© {new Date().getFullYear()} MegaOne. Made With Love by Coderthemes</p>
          </div>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default NavigationBar;