import { useEffect } from 'react';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  useEffect(() => {
    $('.head-sec .slider-social').mouseenter(function () {
      $('.head-sec ~ .aimated-cursor').removeClass('magic');
    });
    $('.head-sec .slider-social').mouseleave(function () {
      $('.head-sec ~ .aimated-cursor').addClass('magic');
    });
    $('.head-sec .toggle-btn').on('click', function () {
      $('.broad').addClass('broad-nav');
      $('.broad').css({
        opacity: "1"
      });
      $('.head-nav').hide();
      $('body').addClass('show-modal');
      $('.head-sec .toggle-btn').css({
        display: 'none'
      });
    });
    $('.close-nav').click(function () {
      $('.broad').css({
        opacity: "0"
      });
      $('body').removeClass('show-modal');
      setTimeout(function () {
        $('.broad').removeClass('broad-nav');
      }, 500);
      $('.head-sec .toggle-btn').css({
        display: 'block'
      });
    });
    $('.broad ul li a.nav-link').mouseenter(function () {
      $('.broad .particle').addClass("show-p");
    });
    $('.broad ul li a.nav-link').mouseleave(function () {
      $('.broad .particle').removeClass("show-p");
    });
    $(window).on('scroll', function () {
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
  return <header className="head-sec cursor-light" id="head-sec">
      <div className="navigation">
        <div className="slider-icons">
          <ul className="slider-social social-icons">
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-facebook-f" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-youtube" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="lab la-instagram" /> </a></li>
          </ul>
        </div>
        <div className="navigation-toggle">
          <ul className="slider-social toggle-btn">
            <li className="animated-wrap">
              <Link className="animated-element" to="">
                <span />
                <span />
                <span />
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="broad">
        <ul className="slider-social close-nav">
          <li className="animated-wrap"><Link className="animated-element" to=""><i className="las la-times" /></Link></li>
        </ul>
        <nav className="navbar navbar-light">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link scroll" href="#head-sec">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link scroll" href="#about-sec">About Event</a>
            </li>
            <li className="nav-item">
              <a className="nav-link scroll" href="#speaker-sec">Organizers</a>
            </li>
            <li className="nav-item">
              <a className="nav-link scroll" href="#portfolio-sec">Gallery</a>
            </li>
            <li className="nav-item">
              <a className="nav-link scroll" href="#pricing-sec">Buy Ticket</a>
            </li>
            <li className="nav-item">
              <a className="nav-link scroll" href="#contact-sec">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>;
};
export default NavigationBar;