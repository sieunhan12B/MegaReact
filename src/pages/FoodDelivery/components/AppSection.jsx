import { Col, Container, Row } from "react-bootstrap";
import app1Img from "../assets/img/app1.png";
import app2Img from "../assets/img/app2.png";
const AppSection = () => {
  return <section className="app-sec padding-top padding-bottom text-center bg-2" id="app-sec">
      <Container>
        <Row>
          <Col xs={12}>
            <div className="heading-area padding-bottom">
              <span className="sub-heading">Better experience on obile ordering.</span>
              <h4 className="heading">download our latest app from mobile stores.</h4>
            </div>
          </Col>
          <Col xs={12}>
            <Row className="apps-details">
              <Col xs={12} md={6}>
                <a href="https://www.apple.com/ios/app-store/">
                  <div className="app-l">
                    <div className="img-holder">
                      <img src={app1Img} />
                    </div>
                    <h4 className="app-loc">iOS App Store</h4>
                  </div>
                </a>
              </Col>
              <Col xs={12} md={6}>
                <a href="https://play.google.com/store/apps?hl=en">
                  <div className="app-l">
                    <div className="img-holder">
                      <img src={app2Img} />
                    </div>
                    <h4 className="app-loc">Google App Store</h4>
                  </div>
                </a>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AppSection;