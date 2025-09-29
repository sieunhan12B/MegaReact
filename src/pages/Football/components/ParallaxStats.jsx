import { useEffect } from 'react';
import '@vendor/js/parallaxie.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const ParallaxStats = () => {
  useEffect(() => {
    const windowWidth = $(window).width();
    if (windowWidth && windowWidth > 992) {
      $(".parallax").parallaxie({
        speed: 0.55,
        offset: 0
      });
    }
  }, []);
  return <section className="parallax bg-img1">
      <div className="bg-overlay bg-black opacity-5" />
      <Container>
        <Row>
          <Col lg={3} sm={6}>
            <div className="parallax-box text-white">
              <i className="fa fa-check" aria-hidden="true" />
              <h2 className="count">1800</h2>
              <h5>Total Matches</h5>
            </div>
          </Col>
          <Col lg={3} sm={6}>
            <div className="parallax-box text-white">
              <i className="fa fa-flag" aria-hidden="true" />
              <h2 className="count">125</h2>
              <h5>Total Goals</h5>
            </div>
          </Col>
          <Col lg={3} sm={6}>
            <div className="parallax-box text-white">
              <i className="fas fa-donate" aria-hidden="true" />
              <h2 className="count">5500</h2>
              <h5>Team Donation</h5>
            </div>
          </Col>
          <Col lg={3} sm={6}>
            <div className="parallax-box text-white">
              <i className="fas fa-trophy" aria-hidden="true" />
              <h2 className="count">17</h2>
              <h5>Winners</h5>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ParallaxStats;