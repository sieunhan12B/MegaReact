import { Col, Container, Row } from "react-bootstrap";
const ProjectStats = () => {
  return <section>
      <Container fluid>
        <Row>
          <Col md={3} className="p-0">
            <div>
              <div className="bg-overlay" />
              <div className="counter-text">
                <div className="counter-num">125</div>
                <div className="counter-heading"><h5>HAPPY CUSTOMER</h5> </div>
              </div>
            </div>
          </Col>
          <Col md={3} className="p-0">
            <div>
              <div className="bg-overlay opacity-9" />
              <div className="counter-text">
                <div className="counter-num">865k</div>
                <div className="counter-heading"><h5>LINES OF CODES</h5> </div>
              </div>
            </div>
          </Col>
          <Col md={3} className="p-0">
            <div>
              <div className="bg-overlay opacity-8" />
              <div className="counter-text">
                <div className="counter-num">510</div>
                <div className="counter-heading"><h5>PROJECTED COMPLETED</h5> </div>
              </div>
            </div>
          </Col>
          <Col md={3} className="p-0">
            <div>
              <div className="bg-overlay opacity-7" />
              <div className="counter-text">
                <div className="counter-num">1350</div>
                <div className="counter-heading"><h5>CUP OF COFFEES</h5> </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ProjectStats;