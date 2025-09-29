import { Card, Col, Container, Row } from "react-bootstrap";
const ServicesParallax2 = () => {
  return <section id="contact-content" className="contact-content">
      <Container>
        <Row>
          <Col sm={12} md={6} lg={4} className="mt-sm-0 mt-md-0 mt-lg-0 mb-md-3 mb-lg-0">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-history bg-feature-icon" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Who We Are</h2>
                <p className="card-text sub-heading mb-3">Lorem ipsum dolor sit amet, adipi elit et dolore magna.</p></Card.Body>
            </Card>
          </Col>
          <Col sm={12} md={6} lg={4} className="mt-5 mt-md-5 mt-lg-0 ">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-map-marked bg-feature-icon" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Where We Are</h2>
                <p className="card-text mb-3">123 Street, New York<br />United States Of America.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col sm={12} md={6} lg={4} className="mt-5 mt-md-0 mt-lg-0 mb-5 mb-md-0 mb-lg-0">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-envelope-open-text bg-feature-icon" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Email &amp; Call</h2>
                <p className="card-text sub-heading mb-3">email@website.com<br />+1 010 853 7970</p></Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ServicesParallax2;