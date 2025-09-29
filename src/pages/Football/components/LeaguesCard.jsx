import teamLogo1 from '../assets/img/team-logo1.png';
import teamLogo4 from '../assets/img/team-logo4.png';
import teamLogo5 from '../assets/img/team-logo5.png';
import teamLogo6 from '../assets/img/team-logo6.png';
import about1 from '../assets/img/about1.jpg';
import about2 from '../assets/img/about2.jpg';
import about3 from '../assets/img/about3.jpg';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const LeaguesCard = () => {
  return <div className="bacKground-svg">
      <div className="lastest-update">
        <Container className="match-live-container">
          <Row className="match-live-update">
            <Col xs={12} md={12} lg={6} className="d-flex justify-content-center align-items-center match-live-col">
              <Row className="justify-content-center align-items-center">
                <Col xs={4}>
                  <img src={teamLogo1} alt="team logo1" />
                </Col>
                <Col xs={4} className="text-center match-update-content">
                  <h6 className="sub-title">Jan 10th, 2020</h6>
                  <h2 className="title">1 - 3</h2>
                  <span>Champions League</span>
                </Col>
                <Col xs={4}>
                  <img src={teamLogo5} alt="team logo1" />
                </Col>
              </Row>
            </Col>
            <Col xs={12} md={12} lg={6} className="d-flex justify-content-center align-items-center">
              <div className="row justify-content-center align-items-center">
                <Col xs={4}>
                  <img src={teamLogo4} alt="team logo1" />
                </Col>
                <Col xs={4} className="text-center match-update-content">
                  <h6 className="sub-title">Jan 10th, 2020</h6>
                  <h2 className="title">2 - 2</h2>
                  <span>Champions League</span>
                </Col>
                <Col xs={4}>
                  <img src={teamLogo6} alt="team logo1" />
                </Col>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="manage-spacing" />
      <section className="about-us" id="about-us">
        <Container>
          <Row>
            <Col sm={12} md={12} lg={6} className="text-md-center text-sm-center text-lg-left">
              <div className="about-heading">
                <h6 className="sub-title main-color">Join Our Club</h6>
                <h1 className="title">ABOUT US</h1>
              </div>
            </Col>
            <Col sm={12} md={12} lg={6} className="text-md-center text-sm-center text-lg-right d-flex align-items-md-center">
              <div className="about-heading">
                <p>There are many variations of passages of Lorem Ipsum available be the majority have suffered alteration in some form.</p>
              </div>
            </Col>
            <Col sm={12} md={12} lg={6}>
              <div className="new1">
                <div className="media">
                  <Row>
                    <Col sm={12} md={6}>
                      <img src={about1} className="mr-3" alt="..." />
                    </Col>
                    <Col sm={12} md={6} className="align-self-center">
                      <div className="media-body">
                        <h6 className="sub-title">Jan 3rd, 2020</h6>
                        <h4 className="title">BEST SOCCER DRILLS</h4>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit la Pellentesque .</p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
              <div className="new1">
                <div className="media">
                  <Row>
                    <Col sm={12} md={6}>
                      <img src={about2} className="mr-3" alt="..." />
                    </Col>
                    <Col sm={12} md={6} className="align-self-center">
                      <div className="media-body">
                        <h6 className="sub-title">March 20th, 2020</h6>
                        <h4 className="title">FOOTBALL MATCH HIGHLIGHTS</h4>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit la Pellentesque .</p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
            <Col sm={12} md={12} lg={6}>
              <div className="new2">
                <div className="card">
                  <div className="image-holder">
                    <a data-fancybox href="https://vimeo.com/95488961" className="video-btn"><i className="fas fa-play-circle" /></a>
                    <img src={about3} alt="new 3" />
                  </div>
                  <div className="card-body">
                    <h6 className="sub-title">April 20th, 2020</h6>
                    <h4 className="title">FOOTBALL MATCH HIGHLIGHTS</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit la Pellentesque .</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>;
};
export default LeaguesCard;