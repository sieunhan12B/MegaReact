import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  useEffect(() => {
    $('.side-menu').removeClass('hidden');
    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();
      if (scrollTop && scrollTop > 260) {
        $('.fixed-nav-on-scroll').removeClass('d-none');
      } else {
        $('.fixed-nav-on-scroll').addClass('d-none');
      }
    });
    $(".scroll").on("click", function (event) {
      event.preventDefault();
      const hash = $(this.hash);
      const offset = hash.offset();
      if (offset) {
        $("html,body").animate({
          scrollTop: offset.top - 0
        }, 1200);
      }
    });
    if ($(".sidemenu_toggle").length) {
      $(".sidemenu_toggle").on("click", function () {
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
  return <>
      <header>
        <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
          <Row className="w-100 no-gutters mt-5">
            <Col xs={12} md={6} className="d-flex">
              <Link to="" className="sidemenu_btn d-block sidemenu_toggle">
                <span />
                <span />
                <span />
              </Link>
            </Col>
            <Col md={6} className="d-flex justify-content-end d-none d-md-flex">
              <a href="#contact" className="btn btn-medium btn-rounded btn-trans mr-lg-4 d-none d-lg-inline-block scroll text-uppercase">Buy Now</a>
            </Col>
          </Row>
        </nav>
        <div className="side-menu hidden">
          <div className="inner-wrapper">
            <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
            <nav className="side-nav w-100">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a href="#banner" className="nav-link scroll"><span>01.</span>Home</a>
                </li>
                <li className="nav-item">
                  <a href="#overview" className="nav-link scroll"><span>02.</span>Overview</a>
                </li>
                <li className="nav-item">
                  <a href="#testimonials" className="nav-link scroll"><span>03.</span>Reviews</a>
                </li>
                <li className="nav-item">
                  <Link to="/product-dark/standalone" className="nav-link"><span>05.</span>Product Detail</Link>
                </li>
                <li className="nav-item">
                  <a href="#contact" className="nav-link scroll"><span>04.</span>Buy Now</a>
                </li>
              </ul>
            </nav>
            <div className="side-footer w-100">
              <ul className="social-icons-simple">
                <li><a href=""><i className="fab fa-facebook-f" /> </a> </li>
                <li><a href=""><i className="fab fa-instagram" /> </a> </li>
                <li><a href=""><i className="fab fa-twitter" /> </a> </li>
                <li><a href=""><i className="fab fa-linkedin-in" /> </a> </li>
              </ul>
              <p>© {new Date().getFullYear()} MegaOne. Made With Love by <span className="d-block">Coderthemes</span></p>
            </div>
          </div>
        </div>
        <a id="close_side_menu" href="" />
      </header>

      <div className="fixed-nav-on-scroll fixed-nav-appear d-none sidemenu_toggle">
        <Row className="no-gutters">
          <div className="fixed-icon-scroll">
            <a className="menu_bars menu-bars-setting link mr-3 mr-lg-0">
              <div className="menu-lines">
                <span />
                <span />
                <span />
              </div>
            </a>
          </div>
        </Row>
      </div>
    </>;
};
export default NavigationBar;