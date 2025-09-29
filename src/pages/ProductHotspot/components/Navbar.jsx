import { useEffect } from 'react';
import logoImg from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
const Navbar = () => {
  function myClick() {
    $('#my_tog').on("click", function () {
      $(".side_nav").addClass("expand_nav");
      $("#my_tog").addClass("close_nav");
      $("#my_tog").attr("id", "close_nav");
      $(".overlay-body").addClass("show_body_overlay");
      $('#pp-nav').hide();
    });
    $('#close_nav').on("click", function () {
      $("#close_nav").removeClass("close_nav");
      $(".side_nav").removeClass("expand_nav");
      $("#my_tog").removeClass("close_nav");
      $("#close_nav").attr("id", "my_tog");
      $(".overlay-body").removeClass("show_body_overlay");
      $('#pp-nav').show();
    });
  }
  function broadNavbar() {
    $('.side-nav-menu .nav-menu li a').on("click", function () {
      $(".side_nav").removeClass("expand_nav");
      $("#close_nav").removeClass("close_nav");
      $(".side_nav").removeClass("expand_nav");
      $("#my_tog").removeClass("close_nav");
      $("#close_nav").attr("id", "my_tog");
      $('#pp-nav').show();
      $('.side-nav-menu .nav-menu .nav-item .nav-link').removeClass('active');
      $(this).addClass('active');
    });
    $('.my_nav_tog').click(function () {
      $('.broad').addClass('broad-nav');
      $('.broad').css({
        opacity: "1"
      });
      $('.head-nav').hide();
      $('body').addClass('show-modal');
    });
    $('.btn-close').click(function () {
      $('.broad').css({
        opacity: "0"
      });
      $('body').removeClass('show-modal');
      setTimeout(function () {
        $('.broad').removeClass('broad-nav');
      }, 100);
    });
    $('.broad ul li a').click(function () {
      $('.broad').css({
        opacity: "0"
      });
      $('body').removeClass('show-modal');
      setTimeout(function () {
        $('.broad').removeClass('broad-nav');
      }, 100);
    });
    $(window).on('scroll', function () {
      const width = $(window).width();
      const top = $(this).scrollTop();
      if (width && width <= 767) {
        if (top && top > 300) {
          $('#home').addClass('fixed-top');
          $('#home').addClass('fix-top');
          $('#pagepiling').addClass('margin-manage');
        } else {
          $('#home').removeClass('fixed-top');
          $('#home').removeClass('fix-top');
          $('#pagepiling').removeClass('margin-manage');
        }
      } else {
        $('#home').removeClass('fixed-top');
        $('#home').removeClass('fix-top');
      }
    });
    $('.overlay-body').on('click', function () {
      $("#close_nav").removeClass("close_nav");
      $(".side_nav").removeClass("expand_nav");
      $("#my_tog").removeClass("close_nav");
      $("#close_nav").attr("id", "my_tog");
      $(".overlay-body").removeClass('show_body_overlay');
    });
    $(".broad .nav-menu .nav-link").on("click", event => {
      event.preventDefault();
      const offset = $(this.hash).offset();
      let off_set = 65;
      if (screen.width > 768) {
        off_set = 140;
      }
      $("html,body").animate({
        scrollTop: offset && offset.top && offset.top - off_set
      }, 100);
    });
  }
  function stickyHeader() {
    jQuery(function ($) {
      $(window).on('scroll', function () {
        const top = $(this)?.scrollTop();
        if (top && top > 260) {
          // Set position from top to add class
          $('header').addClass('header-appear');
        } else {
          $('header').removeClass('header-appear');
        }
      });

      //scroll to appear
      $(window).on('scroll', () => {
        const top = $(this)?.scrollTop();
        if (top && top > 500) $('.scroll-top-arrow').fadeIn('slow');else $('.scroll-top-arrow').fadeOut('slow');
      });

      //Click event to scroll to top
      $(document).on('click', '.scroll-top-arrow', function () {
        $('html, body').animate({
          scrollTop: 0
        }, 800);
        return false;
      });
    });
  }
  useEffect(() => {
    broadNavbar();
    stickyHeader();
  }, []);
  return <div className="wrap_container cursor-light">
      <div className="main_container">
        <div className="side_nav">
          <div className="my-sticky-nav">
            <div className="side_menu">
              <Link className="brand-logo link" to="/product-hotspot">
                <img src={logoImg} alt="logo" style={{
                height: '87%',
                width: '87%'
              }} />
              </Link>
              <div id="my_tog" className="my_tog link" onMouseOver={() => myClick()}>
                <span />
                <span />
                <span />
              </div>
              <div>
                <Link className="brand-logo sticky-logo link" to="/product-hotspot">
                  <img src={logoImg} alt="logo" style={{
                  height: '80%',
                  width: '80%'
                }} />
                </Link>
              </div>

              <nav className="side-nav-menu">
                <ul className="nav-menu nav-fill" id="menu">
                  <li className="nav-item">
                    <a data-menuanchor="home-banner" className="nav-link link active line" href="#home-banner">Home </a>
                  </li>
                  <li className="nav-item">
                    <a data-menuanchor="all-products" className="nav-link link line" href="#all-products">Products</a>
                  </li>
                  <li className="nav-item">
                    <a data-menuanchor="reviews" className="nav-link link line" href="#reviews">Reviews</a>
                  </li>
                  <li className="nav-item">
                    <a data-menuanchor="contact" className="nav-link link line" href="#contact">Contact</a></li>
                </ul>
                <div className="slider-social side-icons">
                  <ul className="list-unstyled">
                    <li><a className="facebook-bg-hvr" href=""><i className="fab fa-facebook-f" /></a></li>
                    <li><a className="twitter-bg-hvr" href=""><i className="fab fa-twitter" /></a></li>
                    <li><a className="linkedin-bg-hvr" href=""><i className="fab fa-linkedin-in" /></a></li>
                    <li><a className="instagram-bg-hvr" href=""><i className="fab fa-instagram" /></a></li>
                  </ul>
                </div>
                <p className="rites-res link"><span style={{
                  color: '#ffffff'
                }}>© {new Date().getFullYear()} MegaOne.</span></p>
              </nav>
            </div>
          </div>
        </div>

        <header id="home">
          <nav className="navbar navbar-light bg-light cursor-light d-md-none">
            <div className="my_nav_tog d-block d-md-none">
              <span />
              <span />
              <span />
            </div>
            <Link className="navbar-brand ml-auto" to="/product-hotspot">
              <img src={logoImg} alt="Logo" style={{
              height: '100%',
              width: '100%'
            }} />
            </Link>
          </nav>
          <div className="broad">
            <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
            <nav className="side-nav-menu">
              <Link className="brand-logo" to="/product-hotspot">
                <img src={logoImg} alt="Logo" style={{
                height: '90%',
                width: '90%'
              }} />
              </Link>
              <ul className="nav-menu nav-fill">
                <li className="nav-item">
                  <a className="nav-link" href="#home-banner">Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#all-products">Products</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#reviews">Reviews</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact">Contact</a>
                </li>
              </ul>
              <div className="social-icons">
                <span><a href=""><i className="fab fa-facebook-f" /></a></span>
                <span><a href=""><i className="fab fa-twitter" /></a></span>
                <span><a href=""><i className="fab fa-linkedin-in" /></a></span>
                <span><a href=""><i className="fab fa-instagram" /></a></span>
              </div>
              <p className="rites-res"><span className="d-block">© {new Date().getFullYear()} MegaOne.</span></p>
            </nav>
          </div>
        </header>
      </div>
    </div>;
};
export default Navbar;