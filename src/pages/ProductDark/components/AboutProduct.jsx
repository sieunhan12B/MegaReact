import { Card, Col, Container, Row } from "react-bootstrap";
const AboutProduct = () => {
  return <section className="about">
      <Container>
        <Row className="no-gutters">
          <Col xs={12} md={4} lg={4} className="wow fadeInLeft" data-wow-delay="250ms" data-wow-duration="1s" style={{
          visibility: 'visible',
          animationDelay: '400ms',
          animationName: 'fadeInLeft'
        }}>
            <div className="cover">
              <Card>
                <h1 className="numbering text-green">01.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">Trending Design</h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
          <Col xs={12} md={4} lg={4} className="wow fadeInUp" data-wow-delay="250ms" data-wow-duration="1s" style={{
          visibility: 'visible',
          animationDelay: '400ms',
          animationName: 'fadeInUp'
        }}>
            <div className="cover">
              <Card>
                <h1 className="numbering">02.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">Smart Applications</h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
          <Col xs={12} md={4} lg={4} className=" wow fadeInRight" data-wow-delay="250ms" data-wow-duration="1s" style={{
          visibility: 'visible',
          animationDelay: '400ms',
          animationName: 'fadeInRight'
        }}>
            <div className="cover">
              <Card>
                <h1 className="numbering">03.</h1>
              </Card>
              <Card.Body>
                <h5 className="card-title">Easy Installation</h5>
                <p className="card-text info">Lorem ipsum dolor amet, consectetur adipiscing elit augue diam, accumsan  ipsum dolor sit amet, consectetur adipiscing.</p>
              </Card.Body>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutProduct;