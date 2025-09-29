import { useEffect } from 'react';
import slide5 from '../assets/img/slide5.jpg';
import logoWhite from '../assets/img/logo-white.png';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  const morphicWindow = x => {
    const owl = $('#sync1');
    owl.trigger('stop.owl.autoplay');
    setTimeout(function () {
      $('#' + x).addClass("modal-view").fadeIn(800);
    }, 50);
    setTimeout(function () {
      $('body').addClass('show-modal').fadeIn(800);
    }, 50);
  };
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
    $("[data-fancybox]").fancybox({
      afterShow: function () {
        const owl = $('#sync1');
        owl.trigger('stop.owl.autoplay');
      },
      afterClose: function () {
        const owl = $('#sync1');
        owl.trigger('play.owl.autoplay');
      }
    });
    $('#contact-page-btn').on('click', function () {
      $('.main-page-section').hide(500);
      $('.contact-page-section').show(500);
      $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
    });
  }, []);
  return <header>
      <nav className="navbar navbar-top-default navbar-expand-lg navbar-simple nav-line">
        <Row className="w-100 no-gutters">
          <Col xs={8} md={4}>
            <Link to="" className="sidemenu_btn d-block" id="sidemenu_toggle">
              <span />
              <span />
              <span />
            </Link>
          </Col>
          <Col xs={4} md={6} lg={4}>
            <Link to="/portfolio-column" title="Logo" className="logo" id="main-page-btn">
              <img src={logoWhite} alt="logo" className="logo-white" />
            </Link>
          </Col>
          <Col lg={4} className="d-flex align-items-lg-center justify-content-end d-none d-md-block">
            <div className="header-social-icons">
              <ul className="list-unstyled text-right">
                <li><a className="facebook_bg_hvr2 wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-facebook-f" /></a></li>
                <li><a className="twitter_bg_hvr2 wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-twitter" /></a></li>
                <li><a className="linkdin_bg_hvr2 wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-linkedin-in" /></a></li>
                <li><a className="instagram_bg_hvr2 wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-instagram" /></a></li>
              </ul>
            </div>
          </Col>
        </Row>
      </nav>
      <div className="side-menu hidden">
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <nav className="side-nav w-100">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" onClick={() => morphicWindow('morphic-window1')}><span>01.</span> automotive club</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={() => morphicWindow('morphic-window2')}><span>02.</span> Luxuries shoot</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={() => morphicWindow('morphic-window3')}><span>03.</span> city of lights</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={() => morphicWindow('morphic-window4')}><span>04.</span> plantation</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-fancybox href={slide5}><span>05.</span> Modest Fasion</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-fancybox href="https://vimeo.com/198376997"><span>06.</span> capoeira dancing</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={() => morphicWindow('morphic-window5')}><span>07.</span> Body Fitness</a>
              </li>
            </ul>
          </nav>
          <a href="" className="btn black-btn" id="contact-page-btn">Contact Us</a>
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