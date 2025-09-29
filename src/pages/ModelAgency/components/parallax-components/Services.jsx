import { Card, Col, Container, Row } from "react-bootstrap";
const ServicesParallax = () => {
  return <section id="services" className="services">
      <Container>
        <Row>
          <Col sm={12} lg={4} className="mt-sm-0 mt-md-0 mt-lg-0 mb-5 mb-md-3 mb-lg-0">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-hand-holding-heart bg-feature-icon trans" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Profiles</h2>
                <p className="card-text">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col sm={12} lg={4} className="mt-5 mt-md-0 mt-lg-0 mb-5 mb-md-0 mb-lg-0">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-spa bg-feature-icon" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Casting</h2>
                <p className="card-text sub-heading">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col sm={12} lg={4} className="mt-5 mt-md-5 mt-lg-0">
            <Card className="box text-center">
              <div className="feature-icon text-center">
                <i className="las la-magic bg-feature-icon" />
              </div>
              <Card.Body>
                <h2 className="card-title text-grey">Training</h2>
                <p className="card-text sub-heading">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ServicesParallax;