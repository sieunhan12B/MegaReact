import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/img/logo.png';
import logoWhite from '../assets/img/logo-white.png';
import navImg from '../assets/img/nav-img.jpg';
import { Col } from 'react-bootstrap';
const NavigationBar = () => {
  useEffect(() => {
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
        <div className="navbar-header">
          <a className="logo" href="#"><img src={logoImg} alt="img" /></a>
        </div>
        <div className="menu-btn ml-auto">
          <span />
          <span />
          <span />
        </div>
      </nav>
      <div className="outer-wrapper">
        <div className="nav-img">
          <img src={navImg} alt="BACKGROUND IMAGE" />
        </div>
        <div className="overlay1">
          <a className="close-outerwindow"><i className="fas fa-times" /></a>
          <nav className="navbar-1 w-100">
            <div className="row text-center">
              <Col xs={12}>
                <div className="logo-img text-center">
                  <a className="logo" href="#"><img src={logoWhite} alt="img" /></a>
                </div>
                <ul className="navbar-nav mt-5 text-center">
                  <li className="nav-item"><Link className="nav-link active" to="/creative-portfolio">Home</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/creative-portfolio/food">Food</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/creative-portfolio/model">Models</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/creative-portfolio/lifestyle">Life Style</Link></li>
                </ul>
                <div className="footer-social">
                  <ul className="list-unstyled text-white">
                    <li><a className="wow fadeInUp facebook-bg-hvr" href=""><i className="fab fa-facebook-f" /></a></li>
                    <li><a className="wow fadeInDown twitter-bg-hvr" href=""><i className="fab fa-twitter" aria-hidden="true" /></a></li>
                    <li><a className="wow fadeInUp google-bg-hvr" href=""><i className="fab fa-google-plus-g" aria-hidden="true" /></a></li>
                    <li><a className="wow fadeInDown linkedin-bg-hvr" href=""><i className="fab fa-linkedin-in" aria-hidden="true" /></a></li>
                    <li><a className="wow fadeInUp instagram-bg-hvr" href=""><i className="fab fa-instagram" aria-hidden="true" /></a></li>
                  </ul>
                </div>
              </Col>
            </div>
          </nav>
        </div>
      </div>
    </header>;
};
export default NavigationBar;