import { useEffect } from 'react';
import logoWhite from '../assets/img/logo-white.png';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = ({
  darkTheme
}) => {
  useEffect(() => {
    const scrollTop = window.scrollY;
    $(window).on('scroll', function () {
      if (scrollTop && scrollTop > 260) {
        // Set position from top to add class
        $('header').addClass('header-appear');
      } else {
        $('header').removeClass('header-appear');
      }
    });
    $('.side-menu').removeClass('hidden');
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
  return <header className={darkTheme ? 'other-page' : ''}>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
        <Container>
          <a href="#home" title="Logo" className="logo scroll">
            <img src={logoWhite} alt="logo" className="logo-white" />
          </a>
          <div className="collapse navbar-collapse" id="megaone">
            <div className="navbar-nav ml-auto">
              <a className="nav-link scroll" href="#rev-slider">Home</a>
              <a className="nav-link scroll" href="#about-us">About Team</a>
              <a className="nav-link scroll" href="#leaderboard">Leaderboard</a>
              <a className="nav-link scroll" href="#portfolio">Gallery</a>
              <a className="nav-link scroll" href="#team">Players</a>
              <a className="nav-link scroll" href="#client">Reviews</a>
              <a className="nav-link scroll" href="#contact">Contact</a>
            </div>
          </div>
          <Link to="" className="sidemenu_btn" id="sidemenu_toggle">
            <span />
            <span />
            <span />
          </Link>
        </Container>
      </nav>
      <div className="side-menu hidden">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav w-100">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link scroll" href="#rev-slider">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#about-us">About Team</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#leaderboard">Leaderboard</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#portfolio">Gallery</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#team">Players</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#client">Reviews</a>
              </li>
              <li className="nav-item">
                <a className="nav-link scroll" href="#contact">Contact</a>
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