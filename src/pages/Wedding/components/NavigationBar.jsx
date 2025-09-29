import { useEffect } from 'react';
import logoBlack from '../assets/img/logo-black.png';
import logoWhite from '../assets/img/logo-white.png';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  useEffect(() => {
    $(".nav-link.scroll").on("click", function (event) {
      event.preventDefault();
      const hash = $(this.hash);
      const offset = hash.offset();
      if (offset && offset) {
        $("html,body").animate({
          scrollTop: offset.top - 60
        }, 300);
      }
    });
    $(".side-nav .navbar-nav .nav-item .nav-link.scroll").on("click", function (event) {
      event.preventDefault();
      const hash = $(this.hash);
      const offset = hash.offset();
      if (offset) {
        $("html,body").animate({
          scrollTop: offset.top - 700
        }, 300);
      }
    });
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 260) {
        $('header').addClass('header-appear');
      } else {
        $('header').removeClass('header-appear');
      }
    });
    $('.head-sec .slider-social').mouseenter(() => {
      $('.head-sec ~ .aimated-cursor').removeClass('magic');
    });
    $('.head-sec .slider-social').mouseleave(() => {
      $('.head-sec ~ .aimated-cursor').addClass('magic');
    });
    $('.slider-sec .slider-social').mouseenter(() => {
      $('.slider-sec ~ .aimated-cursor').removeClass('magic');
    });
    $('.slider-sec .slider-social').mouseleave(() => {
      $('.slider-sec ~ .aimated-cursor').addClass('magic');
    });
    if ($("#sidemenu_toggle").length) {
      const width = $(window).width();
      if (width && width < 767) {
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
      //Greater then 767 run this script
      else {
        $("#sidemenu_toggle").on("click", () => {
          $(".pushwrap").toggleClass("active");
          $(".slider-sec").addClass("push-slider-up");
          $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(500);
        }), $("#close_side_menu").on("click", () => {
          $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
          $(".slider-sec").removeClass("push-slider-up");
        }), $(".side-nav .navbar-nav .nav-link").on("click", () => {
          $(".slider-sec").removeClass("push-slider-up");
          $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
        }), $("#btn_sideNavClose").on("click", () => {
          $(".slider-sec").removeClass("push-slider-up");
          $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
        });
      }
    }
    $(window).on('scroll', () => {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 300) {
        $('header .navigation-toggle').addClass('fixed-top');
        $('header .navigation-toggle').addClass('fix-top');
        $('header .close-nav').addClass('bg-fill');
      } else {
        $('header .navigation-toggle').removeClass('fixed-top');
        $('header .navigation-toggle').removeClass('fix-top');
        $('header .close-nav').removeClass('bg-fill');
      }
    });
  }, []);
  return <header className="head-sec cursor-light">

      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
        <Container>
          <a href="#home" title="Logo" className="logo scroll navbar-brand">
            <img src={logoWhite} alt="logo" className="logo-white" />
            <img src={logoBlack} alt="logo" className="logo-dark" />
          </a>

          <div className="collapse navbar-collapse" id="megaone">
            <div className="navbar-nav ml-auto">
              <a className="nav-link active scroll" href="#slider-sec">HOME</a>
              <a className="nav-link scroll" href="#about-sec">ABOUT</a>
              <a className="nav-link scroll" href="#speaker-sec">RSVP</a>
              <a className="nav-link scroll" href="#portfolio-sec">GALLERY</a>
              <a className="nav-link scroll" href="#timeline-sec">OUR STORY</a>
              <a className="nav-link scroll" href="#testimonial-sec">REVIEWS</a>
            </div>
          </div>

        </Container>
        <div className="navigation-toggle">
          <ul className="slider-social toggle-btn">
            <li className="animated-wrap">
              <Link className="animated-element" to="" id="sidemenu_toggle">
                <span />
                <span />
                <span />
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="side-menu hidden">
        <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
        <span className="mega-title">Isabella &amp; Alex</span>
        <div className="inner-wrapper">
          <nav className="side-nav w-100">
            <Link to="/wedding" title="Logo" className="logo scroll navbar-brand">
              <img src={logoBlack} alt="logo" />
            </Link>
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link scroll" href="#slider-sec">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#about-sec">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#speaker-sec">Rsvp</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#portfolio-sec">Gallary</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#timeline-sec">Our Story</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#testimonial-sec">Reviews</a>
              </li>
            </ul>
          </nav>
          <div className="side-footer w-100">
            <ul className="social-icons-simple">
              <li><a className="facebook-text-hvr" href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a className="instagram-text-hvr" href=""><i className="fab fa-instagram" /> </a> </li>
              <li><a className="twitter-text-hvr" href=""><i className="fab fa-twitter" /> </a> </li>
            </ul>
            <p>© {new Date().getFullYear()} MegaOne. Made With Love by Coderthemes</p>
          </div>
        </div>
      </div>
      <a id="close_side_menu" href="" />

    </header>;
};
export default NavigationBar;