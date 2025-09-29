import { useEffect } from 'react';
import team1Img from '../assets/img/team-1.jpg';
import team2Img from '../assets/img/team-2.jpg';
import team3Img from '../assets/img/team-3.jpg';
import team4Img from '../assets/img/team-4.jpg';
import team5Img from '../assets/img/team-5.jpg';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const OurTeam = () => {
  useEffect(() => {
    $("#ourteam-slider").owlCarousel({
      items: 3,
      margin: 30,
      dots: false,
      nav: true,
      responsive: {
        1280: {
          items: 3
        },
        600: {
          items: 2
        },
        320: {
          items: 1
        }
      }
    });
    $(".owl-prev").html('<span class="fa fa-angle-left"></span>');
    $(".owl-next").html('<span class="fa fa-angle-right"></span>');
  }, []);
  return <section id="our-team" className="padding">
      <Container>
        <Row>
          <Col md={8} sm={12} className="offset-md-2 text-center">
            <div className="heading-title heading_space wow fadeInUp" data-wow-delay="300ms">
              <span>Passionate about perfection</span>
              <h2 className="darkcolor ">OUR EXPERTS COACHES</h2>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <div id="ourteam-slider" className="owl-carousel">
              <div className="item">
                <div className="team-item">
                  <div className="team-img">
                    <img src={team1Img} alt="img" />
                  </div>
                  <div className="team-text">
                    <h2 className="team-name">Richard Stevens</h2>
                    <p>Crossfit Coach</p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-item">
                  <div className="team-img">
                    <img src={team2Img} alt="img" />
                  </div>
                  <div className="team-text">
                    <h2 className="team-name">Richard Stevens</h2>
                    <p>Crossfit Coach</p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-item">
                  <div className="team-img">
                    <img src={team3Img} alt="img" />
                  </div>
                  <div className="team-text">
                    <h2 className="team-name">Richard Stevens</h2>
                    <p>Crossfit Coach</p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-item">
                  <div className="team-img">
                    <img src={team4Img} alt="img" />
                  </div>
                  <div className="team-text">
                    <h2 className="team-name">Richard Stevens</h2>
                    <p>Crossfit Coach</p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-item">
                  <div className="team-img">
                    <img src={team5Img} alt="img" />
                  </div>
                  <div className="team-text">
                    <h2 className="team-name">Richard Stevens</h2>
                    <p>Crossfit Coach</p>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default OurTeam;