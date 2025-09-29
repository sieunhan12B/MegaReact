import { Col, Container, Row } from "react-bootstrap";
const DesignerFeatures = () => {
  return <section className="feature-sec feature-image">
      <Container>
        <Row>
          <Col md={8}>
            <div className="feature-area">
              <div className="quote-icon text-green">
                <i className="fas fa-quote-left" />
              </div>
              <h2 className="feature-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae egestas mi, vel dapibus diam.</h2>
              <h4 className="quote-name text-green">Tina watson</h4>
              <h3 className="quote-des mt-1"><i>Corporate Interior Designer</i></h3>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default DesignerFeatures;