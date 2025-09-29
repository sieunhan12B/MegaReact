import speakerBg from '../assets/img/speaker_bg.png';
import about1Img from '../assets/img/about-us-1.jpg';
import about2Img from '../assets/img/about-us-2.jpg';
import { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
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
          <Col xs={12} md={6} className="text-center about-self">
            <div className="about-heading">
              <span className="heading-subtitle">- THE BRIDE -</span>
              <h2 className="heading-title">Isabella  David</h2>
            </div>
            <div className="about-image-holder">
              <img src={about1Img} alt="Isabella  David" />
            </div>
            <div className="about-img-des">
              <div className="inner-text">
                <p className="small-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.</p>
                <span className="quote">~ Love Quote ~</span>
              </div>
            </div>
          </Col>
          <Col xs={12} md={6} className="text-center about-self">
            <div className="about-heading">
              <span className="heading-subtitle">- THE GROOM -</span>
              <h2 className="heading-title">Alex Ferdinand</h2>
            </div>
            <div className="about-image-holder">
              <img src={about2Img} alt="Alex Ferdinand" />
            </div>
            <div className="about-img-des">
              <div className="inner-text">
                <p className="small-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.</p>
                <span className="quote">~ Love Quote ~</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default AboutSection;