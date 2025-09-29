import { useEffect } from 'react';
import speakerBg from '../assets/img/speaker_bg.png';
import '../assets/js/tilt.jquery';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const AboutSection = () => {
  useEffect(() => {
    $('.about-sec .about-cards .ab-card').on('mouseover', function () {
      $('.about-sec .about-cards .ab-card:nth-child(3)').removeClass('active');
    });
    $('.about-sec .about-cards .ab-card').on('mouseleave', function () {
      $('.about-sec .about-cards .ab-card:nth-child(3)').addClass('active');
    });
  }, []);
  return <div className="about-sec" id="about-sec" style={{
    background: `url("${speakerBg}")`
  }}>
      <Container>
        <Row>
          <Col xs={12} lg={6} className="order-2 order-lg-1 d-flex justify-content-center align-items-center about-img">
            <div className="tilt tilt-movie large-icon" data-tilt>
              <i className="las la-headphones about-icon" />
            </div>
            <i className="las la-plus floating-icon" />
            <i className="las la-circle floating-icon" />
            <i className="las la-caret-up floating-icon" />
            <i className="las la-chart-line floating-icon" />
            <i className="las la-bell floating-icon" />
          </Col>
          <Col xs={12} lg={6} className="order-1 order-lg-2 text-center text-lg-left">
            <div className="about-info">
              <span className="sub-heading">Join it now</span>
              <h4 className="heading">Why You Should Join Event</h4>
              <span className="fly-line" />
              <p className="text-des">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <Row className="location-details">
                <Col xs={12} md={6}>
                  <div className="media">
                    <i className="las la-map-marker d-none d-lg-block" />
                    <div className="media-body">
                      <h5 className="mt-0">WHERE</h5>
                      <p>Manchester, USA</p>
                    </div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="media">
                    <i className="las la-globe d-none d-lg-block" />
                    <div className="media-body">
                      <h5 className="mt-0">WHEN</h5>
                      <p>January 5 to 9, 2021</p>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <Link className="btn anim-btn rounded-pill" to="/event/about">ABOUT EVENT
                    <span /><span /><span /><span />
                  </Link>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
        <Row className="about-cards text-center">
          <Col xs={12} className="about-detail">
            <span className="sub-heading">Join the event</span>
            <h4 className="large-heading">Event Outcomes.</h4>
            <span className="fly-line" />
          </Col>
          <Col xs={12} lg={4} className="ab-card wow fadeInLeft">
            <div className="about-card">
              <i className="las la-microphone-alt" />
              <h4 className="heading"><span>01.</span>Great Speakers</h4>
              <p className="text-des">Lorem Ipsum is simply dummy text of the printing and typesetting and unknown printer galley.</p>
            </div>
          </Col>
          <Col xs={12} lg={4} className="ab-card active wow fadeInUp">
            <div className="about-card">
              <i className="lab la-teamspeak" />
              <h4 className="heading"><span>02.</span>New People</h4>
              <p className="text-des">Lorem Ipsum is simply dummy text of the printing and typesetting and unknown printer galley.</p>
            </div>
          </Col>
          <Col xs={12} lg={4} className="ab-card wow fadeInRight">
            <div className="about-card">
              <i className="las la-glass-cheers" />
              <h4 className="heading"><span>03.</span>Have Fun</h4>
              <p className="text-des">Lorem Ipsum is simply dummy text of the printing and typesetting and unknown printer galley.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default AboutSection;