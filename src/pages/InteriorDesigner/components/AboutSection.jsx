import { Card, Col, Container, Row } from "react-bootstrap";
import aboutImg from "../assets/images/about-img.png";
const AboutSection = () => {
  return <section className="about-sec" id="about">
      <Container>
        <Row className="padding-bottom">
          <Col lg={4}>
            <div className="cover">
              <Card>
                <h1 className="numbering text-green">01.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">Drawing Room</h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
          <Col lg={4} />
          <Col lg={4}>
            <div className="cover">
              <Card>
                <h1 className="numbering text-green">02.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">Drawing Room</h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <div className="about-image">
              <img src={aboutImg} alt="about-image" />
            </div>
          </Col>
        </Row>
        <Row className="padding-top">
          <Col lg={4}>
            <div className="cover">
              <Card>
                <h1 className="numbering text-green">03.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">office workplace </h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
          <Col lg={4} />
          <Col lg={4}>
            <div className="cover">
              <Card>
                <h1 className="numbering text-green">04.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">custom designs </h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutSection;