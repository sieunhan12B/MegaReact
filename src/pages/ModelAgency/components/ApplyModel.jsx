import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
const ApplyModel = () => {
  return <section id="booking" className="booking">
      <Container>
        <Row>
          <Col xs={12} lg={10} className="offset-lg-1 wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1.3s" style={{
          visibility: 'visible',
          animationDelay: '700ms',
          animationName: 'fadeInUp'
        }}>
            <div className="booking_text text-center">
              <h6 className="heading text-white">Apply Now</h6>
              <h1 className="main-heading text-white mb-3">Become a Model</h1>
              <p className="sub-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                labore et dolore magna aliqua. Ut enim veniam, quis nostrud exercitation consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.</p>
              <Link to="/model-agency/contact" className="btn btn-large trans-btn white-btn">Apply Now</Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ApplyModel;