import { Col, Container, Row } from "react-bootstrap";
const ModelStats = () => {
  return <section id="stats-sec" className="stats-sec">
      <Container>
        <Row className="text-center">
          <Col xs={12} md={6} lg={3} className="wow bounceIn">
            <div className="media-card">
              <p className="heading">300</p>
              <p className="sub-heading">Happy Customers</p>
            </div>
          </Col>
          <Col xs={12} md={6} lg={3} className="wow bounceIn">
            <div className="media-card">
              <p className="heading">01K</p>
              <p className="sub-heading">Achievements</p>
            </div>
          </Col>
          <Col xs={12} md={6} lg={3} className="wow bounceIn">
            <div className="media-card">
              <p className="heading">200</p>
              <p className="sub-heading">Projects Completed</p>
            </div>
          </Col>
          <Col xs={12} md={6} lg={3} className="wow bounceIn">
            <div className="media-card">
              <p className="heading">100</p>
              <p className="sub-heading">Cup of Coffees</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ModelStats;