import { useEffect } from 'react';
import team1 from '../assets/img/team1.jpg';
import team2 from '../assets/img/team2.jpg';
import team3 from '../assets/img/team3.jpg';
import team4 from '../assets/img/team4.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const OurPlayers = () => {
  useEffect(() => {
    $('.team-carousel').owlCarousel({
      items: 5,
      autoplay: 1500,
      smartSpeed: 1500,
      autoplayHoverPause: true,
      slideBy: 1,
      loop: true,
      margin: 30,
      dots: false,
      nav: false,
      responsive: {
        1200: {
          items: 3
        },
        768: {
          items: 2
        },
        480: {
          items: 1
        },
        320: {
          items: 1
        }
      }
    });
  }, []);
  return <section id="team" className="bacKground-svg">
      <Container>
        <Row className="align-items-lg-end">
          <Col xs={12} lg={12} className="text-center">
            <div className="heading-area mx-570 pr-lg-5">
              <h6 className="sub-title main-color">Let's Meet To Our Players</h6>
              <h1 className="title">OUR PLAYERS</h1>
              <p className="paragraph">There are many variations of passages of Lorem Ipsum available be the majority have suffered alteration in some form.
              </p></div>
          </Col>
        </Row>
        <div className="team-carousel owl-carousel owl-theme mt-lg-5 pt-lg-5">
          <div className="item">
            <div className="team-item">
              <img src={team1} alt="team" />
              <div className="team-detail">
                <h5 className="m-0">Alan David</h5>
                <p className="mb-2">Goal Keeper</p>
                <ul className="social-icon social-icon-clr-hvr">
                  <li><a href=""><i className="fab fa-facebook-f" /></a></li>
                  <li><a href=""><i className="fab fa-instagram" /></a></li>
                  <li><a href=""><i className="fab fa-twitter" /></a></li>
                  <li><a href=""><i className="fab fa-linkedin-in" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="team-item">
              <img src={team2} alt="team" />
              <div className="team-detail">
                <h5 className="m-0">Mike Smith</h5>
                <p className="mb-2">Captain</p>
                <ul className="social-icon social-icon-clr-hvr">
                  <li><a href=""><i className="fab fa-facebook-f" /></a></li>
                  <li><a href=""><i className="fab fa-instagram" /></a></li>
                  <li><a href=""><i className="fab fa-twitter" /></a></li>
                  <li><a href=""><i className="fab fa-linkedin-in" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="team-item">
              <img src={team3} alt="team" />
              <div className="team-detail">
                <h5 className="m-0">Jone Paul</h5>
                <p className="mb-2">Defender</p>
                <ul className="social-icon social-icon-clr-hvr">
                  <li><a href=""><i className="fab fa-facebook-f" /></a></li>
                  <li><a href=""><i className="fab fa-instagram" /></a></li>
                  <li><a href=""><i className="fab fa-twitter" /></a></li>
                  <li><a href=""><i className="fab fa-linkedin-in" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="team-item">
              <img src={team4} alt="team" />
              <div className="team-detail">
                <h5 className="m-0">Smith Al</h5>
                <p className="mb-2">Defender</p>
                <ul className="social-icon social-icon-clr-hvr">
                  <li><a href=""><i className="fab fa-facebook-f" /></a></li>
                  <li><a href=""><i className="fab fa-instagram" /></a></li>
                  <li><a href=""><i className="fab fa-twitter" /></a></li>
                  <li><a href=""><i className="fab fa-linkedin-in" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>;
};
export default OurPlayers;