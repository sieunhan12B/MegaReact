import { Link } from "react-router-dom";
import WOW from 'wow.js';
import { useEffect } from "react";
import sliderEle1 from "../assets/img/slider-ele1.png";
import sliderEle3 from "../assets/img/slider-ele3.png";
import sliderEle4 from "../assets/img/slider-ele4.png";
import sliderEle5 from "../assets/img/slider-ele5.png";
import "@vendor/css/wow.css";
import { Col, Container, Row } from "react-bootstrap";
const Hero = () => {
  const wowAnimation = () => {
    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: false,
      live: true
    });
    new WOW().init();
  };
  useEffect(() => {
    wowAnimation();
    $('.main-banner,home').mousemove(function (e) {
      $('[data-depth]').each(function () {
        const depth = $(this).data('depth');
        const amountMovedX = e.pageX * -depth / 4;
        const amountMovedY = e.pageY * -depth / 4;
        $(this).css({
          'transform': 'translate3d(' + amountMovedX + 'px,' + amountMovedY + 'px, 0)'
        });
      });
    });
  }, []);
  return <>
      <section className="main-banner cursor-light bg-1">
        <h4 className="d-none">heading</h4>
        <div>
          <div>
            <ul>
              <li>
                <div style={{
                color: 'white'
              }}>
                  Lorem ipsum dolor sit amet purus.
                </div>
                <div>
                  <span className="color-white">Delicious food at your door step.</span>
                </div>
                <div style={{
                color: 'white'
              }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam. Mauris malesuada, nisl non rutrum commodo, sem magna.
                </div>
                <div>
                  <div><img src={sliderEle1} /> </div></div>
                <div><img src={sliderEle3} /> </div>
                <div>
                  <div><img src={sliderEle5} /> </div></div>
                <div><img src={sliderEle4} /> </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="slider-icons">
          <ul className="slider-social banner-social">
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-facebook-f" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-twitter" /></a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-linkedin-in" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-instagram" /> </a></li>
          </ul>
        </div>
      </section>


      <div className="slider-form">
        <Container>
          <Row>
            <Col xs={12} className="wow fadeInUp">
              <form className="row contact-form rounded-pill link no-gutters" id="contact-form-data">
                <Col xs={12} lg={8} className="d-inline-block d-lg-flex align-items-center">
                  <div className="form-group">
                    <label><i className="fas fa-map-marker-alt" aria-hidden="true" /></label>
                    <input type="text" name="userName" placeholder="Your Address" className="form-control" />
                  </div>
                </Col>
                <Col xs={12} lg={4}>
                  <Link to="/food-delivery/restaurant-listing" className="btn main-btn rounded-pill w-100 contact_btn"><i className="fa fa-spinner fa-spin mr-2 d-none" aria-hidden="true" />CHECK FOOD DELIVERY
                  </Link>
                </Col>
              </form>
            </Col>
          </Row>
        </Container>
      </div>
    </>;
};
export default Hero;