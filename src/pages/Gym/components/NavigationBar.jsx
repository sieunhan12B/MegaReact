import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import logoTransparent from '../assets/img/logo-transparent.png';
import { Container } from 'react-bootstrap';
const NavigationBar = () => {
  const sideMenuToggleRef = useRef(null);
  useEffect(() => {
    const $window = $(window);
    if ($("#sidemenu_toggle").length) {
      $("body").addClass("pushwrap");
      $("#sidemenu_toggle").on("click", function () {
        $(".pushwrap").toggleClass("active");
        $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
      }), $("#close_side_menu").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
      }), $("#btn_sideNavClose").on("click", function () {
        $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
      });
    }
    if ($("nav.navbar").hasClass("static-nav")) {
      $window.scroll(function () {
        const $scroll = $window.scrollTop();
        const $navbar = $(".static-nav");
        if ($scroll && $scroll > 200) {
          $navbar.addClass("fixedmenu");
        } else {
          $navbar.removeClass("fixedmenu");
        }
      });
    }
    $("a.pagescroll").on("click", function (event) {
      const hash = window.location.hash;
      if (hash !== '') {
        event.preventDefault();
        const offset = $(hash).offset();
        if (offset) {
          $("html,body").animate({
            scrollTop: offset.top
          }, 1200);
        }
      }
    });

    /*hide menu on mobile click*/
    $(".navbar-nav>li>a").on("click", function () {
      $(".navbar-collapse").collapse("hide");
    });
  }, []);
  return <header className="site-header">
      <nav className="navbar navbar-expand-lg nav-bottom-line center-brand static-nav">
        <Container>
          <a className="navbar-brand" href="#banner-main">
            <img src={logoTransparent} alt="logo" className="logo-default" />
            <img src={logoTransparent} alt="logo" className="logo-scrolled" />
          </a>
          <button className="navbar-toggler navbar-toggler-right d-none collapsed" type="button" data-toggle="collapse" data-target="#xenav">
            <span> </span>
            <span> </span>
            <span> </span>
          </button>
          <div className="collapse navbar-collapse" id="xenav">
            <ul className="navbar-nav" id="container">
              <li className="nav-item">
                <Link className="nav-link pagescroll" to="">Home</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link pagescroll" href="#our-process">About  Fitness</a>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/schedule">Training  Schedule</Link>
              </li>
            </ul>
            <ul className="navbar-nav ml-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/gym/gallery">Gallery</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/pricing">Membership  Plans</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/contact">Contact  Us</Link>
              </li>
            </ul>
          </div>
        </Container>
        <a href="" className="d-inline-block sidemenu_btn" ref={sideMenuToggleRef} id="sidemenu_toggle">
          <span /> <span /> <span />
        </a>
      </nav>
      <div className="side-menu">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav w-100">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link pagescroll" to="">Home</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link pagescroll" href="#our-process">About  Fitness</a>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/schedule">Training  Schedule</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/gallery">Gallery</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/pricing">Membership  Plans</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/gym/contact">Contact  Us</Link>
              </li>
            </ul>
          </nav>
          <div className="side-footer w-100">
            <ul className="social-icons-simple white top40">
              <li><a href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a href=""><i className="fab fa-instagram" /> </a> </li>
              <li><a href=""><i className="fab fa-twitter" /> </a> </li>
            </ul>
            <p className="whitecolor">© 2018 gym. Made With Love by Coderthemes</p>
          </div>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default NavigationBar;