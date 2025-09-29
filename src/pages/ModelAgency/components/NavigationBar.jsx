import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import navbarImg from '../assets/img/navbar-img.jpg';
import logoImg from '../assets/img/logo-img.png';
import { Col, Row } from 'react-bootstrap';
const NavigationBar = () => {
  useEffect(() => {
    const $window = $(window);
    $window.scroll(function () {
      const $scroll = $window.scrollTop();
      const $navbar = $(".sidemenu-nav");
      if (!$navbar.hasClass("sticky-bottom")) {
        if ($scroll && $scroll > 250) {
          $navbar.addClass("fixed-menu");
        } else {
          $navbar.removeClass("fixed-menu");
        }
      }
    });
    $('.menu-btn').on("click", function () {
      $('.outer-wrapper').removeClass('end-anm1');
      $('.outer-wrapper').addClass('inner-wrapper');
      $('.main-content').addClass('main-content-hide');
      $('body').css({
        overflow: 'hidden'
      });
      $('.outer-wrapper').addClass('start-anm1');
    });
    $('.close-outerwindow').on("click", function () {
      $('.outer-wrapper').removeClass('start-anm1');
      $('.outer-wrapper').addClass('end-anm1');
      $('body').css({
        overflow: 'visible'
      });
      $('.main-content').removeClass('main-content-hide');
      setTimeout(function () {
        $('.outer-wrapper').removeClass('inner-wrapper');
      }, 800);
    });
    $('.outer-wrapper ul li a').click(function () {
      $('.outer-wrapper').removeClass('inner-wrapper');
    });
  }, []);
  return <header>
      <nav id="my-nav" className="navbar navbar-expand-lg navbar-light rounded-bar sidemenu-nav">
        <div className="menu-btn">
          <span />
          <span />
          <span />
        </div>
        <div className="logo">
          <a href="#home1" className="scroll"><img src={logoImg} alt="Logo Img" /></a>
        </div>
      </nav>
      <div className="outer-wrapper">
        <div className="nav-img" style={{
        background: `url("${navbarImg}")`
      }}>
        </div>
        <div className="overlay">
          <a className="close-outerwindow"><i className="las la-times" /></a>
          <nav className="navbar-1 w-100">
            <Row className="height small-nav">
              <Col xs={12} md={5} className="d-flex justify-content-center align-items-center text-center text-md-left">
                <ul id="primary" className="navbar-nav">
                  <li className="nav-item"><Link className="nav-link active" to="/model-agency">Home</Link></li>
                  <li className="nav-item"><a className="nav-link" href="/model-agency/works">How It Works</a></li>
                  <li className="nav-item"><a className="nav-link" href="/model-agency/models">Models</a></li>
                  <li className="nav-item"><a className="nav-link" href="/model-agency/about">About Agency</a></li>
                  <li className="nav-item"><a className="nav-link" href="/model-agency/contact">Apply Now</a></li>
                </ul>
              </Col>
              <div className="nav-icons">
                <ul className="side-menu-icons">
                  <li><a href=""><i className="lab la-facebook-f" /></a></li>
                  <li><a href=""><i className="lab la-twitter" /></a></li>
                  <li><a href=""><i className="lab la-google-plus" /></a></li>
                  <li><a href=""><i className="lab la-linkedin-in" /></a></li>
                </ul>
              </div>
            </Row>
          </nav>
        </div>
      </div>
    </header>;
};
export default NavigationBar;