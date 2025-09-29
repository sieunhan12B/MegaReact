import { Col, Container, Row } from "react-bootstrap";
const PersonalTrainingSection = () => {
  return <section className="padding">
      <Container>
        <Row>
          <Col md={8} sm={12} className="offset-md-2 text-center">
            <div className="heading-title heading_space wow fadeInUp" data-wow-delay="300ms">
              <span>Let’s Get Started</span>
              <h2 className="darkcolor">NEED PERSONAL TRAINING?</h2>
            </div>
          </Col>
          <div className="personal-content">
            <p className="mb-5">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus
              metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.</p>
            <a className="btn btn-green btn-rounded btn-large pagescroll" href="#our-process">More Information</a>
          </div>
        </Row>
      </Container>
    </section>;
};
export default PersonalTrainingSection;