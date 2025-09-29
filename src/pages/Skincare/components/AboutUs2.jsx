import { Link } from 'react-router-dom';
import treatmentImg from '../assets/img/treatment.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const AboutUs2 = () => {
  return <section className="about-us-2" id="about">
      <Container>
        <Row className="no-gutters">
          <Col lg={6} md={12} sm={12} className="wow fadeInLeft" data-wow-delay="400ms">
            <div className="about-img">
              <img src={treatmentImg} alt="about-img" />
              <div className="rectangle" />
            </div>
          </Col>
          <Col lg={6} md={12} sm={12} className="wow fadeInRight" data-wow-delay="400ms">
            <div className="about-text">
              <h5 className="subheading">Information about us</h5>
              <h2 className="heading">Skin Care &amp; Treatments</h2>
              <p>Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus. </p>
              <p>Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend.</p>
              <div className="buttons">
                <Link className="btn button btn-rounded trans-btn btn-hvr-white" to="/skincare/standalone">LEARN MORE</Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutUs2;