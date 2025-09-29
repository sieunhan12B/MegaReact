import { useEffect } from 'react';
import countdown1 from '../assets/img/countdown1.jpg';
import '@vendor/js/parallaxie.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const ReceptionDate = () => {
  useEffect(() => {
    const width = $(window).width();
    if (width && width < 780) {
      $('.count-sec').addClass("parallax-disable");
    } else {
      $('.count-sec').removeClass("parallax-disable");
      // parallax
      $('.count-sec').parallaxie({
        speed: 0.5,
        offset: -250
      });
    }
  }, []);
  return <div className="count-sec count-sec1" style={{
    background: `url("${countdown1}")`
  }}>
      <div className="count-overlay" />
      <Container>
        <Row className="text-left banner-2-content">
          <Col xs={12}>
            <div className="text-home">
              <h1 className="heading">Reception</h1>
              <p className="text-white banner-2-content-p">Neque porro quisquam est qui dolorem ipsum</p>
              <p className="sub-heading text-grey">December 10Th 2020</p>
              <a href="#" className="btn white-and-black rounded-pill">Learn More</a>
            </div>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default ReceptionDate;