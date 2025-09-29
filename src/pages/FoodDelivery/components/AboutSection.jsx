import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
const AboutSection = () => {
  useEffect(() => {
    jQuery(function ($) {
      $('.about-sec .features .feature-card').on('mouseover', function () {
        $('.about-sec .features>div:nth-child(2) .feature-card').removeClass('active');
      });
      $('.about-sec .features .feature-card').on('mouseleave', function () {
        $('.about-sec .features>div:nth-child(2) .feature-card').addClass('active');
      });
    });
  }, []);
  return <section className="about-sec padding-bottom padding-top bg-1" id="about-sec">
      <Container>
        <Row>
          <Col xs={12} lg={6} className="text-center text-lg-left">
            <div className="heading-area">
              <span className="sub-heading">Basic info about food delivery.</span>
              <h4 className="heading">we are behind the delicious food delivery.</h4>
            </div>
          </Col>
          <Col xs={12} lg={6} className="d-flex align-items-center text-center text-lg-left">
            <div className="detail-area">
              <p className="text">
                Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.
              </p>
              <p className="text mt-2">
                Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus.
              </p>
            </div>
          </Col>
        </Row>
        <div className="row features padding-top">
          <Col xs={12} lg={4} className="text-center">
            <div className="feature-card">
              <i className="lni lni-bulb" />
              <p className="text">We have new ideas for your food business.</p>
            </div>
          </Col>
          <Col xs={12} lg={4} className="text-center">
            <div className="feature-card active">
              <i className="las la-bicycle" />
              <p className="text">Join our amazing delivery staff.</p>
            </div>
          </Col>
          <Col xs={12} lg={4} className="text-center">
            <div className="feature-card">
              <i className="lni lni-heart" />
              <p className="text">We love our valued food customers.</p>
            </div>
          </Col>
        </div>
      </Container>
    </section>;
};
export default AboutSection;