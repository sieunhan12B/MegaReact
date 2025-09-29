import { useEffect } from 'react';
import logoImg from '../assets/images/logo.png';
const TopNavbar = () => {
  useEffect(() => {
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
    $('.side-menu').removeClass('hidden');
    $('.navbar-collapse .navbar-nav .nav-link:nth-child(2)').removeClass('active');
  }, []);
  return <header>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
        <a href="#home" title="Logo" className="logo">
          <div className="mega-logo">
            <img src={logoImg} alt="logo" className="ml-lg-3 m-0" />
          </div>
        </a>
        <div className="navigation-toggle">
          <ul className="slider-social toggle-btn my-0">
            <li>
              <a href="" className="sidemenu_btn" id="sidemenu_toggle">
                <span />
                <span />
                <span />
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div className="side-menu hidden">
        <span id="btn_sideNavClose">
          <i className="las la-times btn-close" />
        </span>
        <div className="inner-wrapper">
          <nav className="side-nav w-100">
            <a href="#home" title="Logo" className="logo navbar-brand">
              <img src={logoImg} alt="logo" />
            </a>
            <ul className="navbar-nav text-capitalize">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#timeline">Timeline</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#portfolio">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#testimonial">Testimonials</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
            <div className="text-center sidebar_btn">
              <a href="personal-hotspot/download-resume/resume.pdf" download className="btn btn-medium btn-rounded btn-yellow text-capitalize">Download Resume</a>
            </div>
          </nav>
          <div className="side-footer w-100">
            <ul className="social-icons-simple">
              <li><a className="social-icon" href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a className="social-icon" href=""><i className="fab fa-instagram" /> </a> </li>
              <li><a className="social-icon" href=""><i className="fab fa-twitter" /> </a> </li>
              <li><a className="social-icon" href=""><i className="fab fa-linkedin-in" /> </a> </li>
            </ul>
            <p>© {new Date().getFullYear()} MegaOne. Made With Love by Coderthemes</p>
          </div>
        </div>
      </div>
      <a id="close_side_menu" href="" />
    </header>;
};
export default TopNavbar;