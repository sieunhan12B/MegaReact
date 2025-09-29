import { Col, Container, Row } from "react-bootstrap";
const AboutParallax = () => {
  return <section id="about" className="about">
      <Container>
        <Row>
          <Col xs={12} lg={6} className="margin-top-125">
            <div className="about-text text-center text-lg-left">
              <h6 className="heading">Basic info about us</h6>
              <h1 className="main-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h1>
            </div>
          </Col>
          <Col xs={12} lg={6} className="text-center text-lg-left">
            <p className="sub-heading">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus.
              <br /><br />
              Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin.</p>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutParallax;