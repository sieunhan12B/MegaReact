import { Col, Container, Row } from "react-bootstrap";
const About = () => {
  return <section id="about" className="pt-page-2 vh-100 align-items-center d-flex" data-id="about">
      <Container>
        <Row className="align-items-lg-center dot-box">
          <Col lg={6} className="order-lg-2">
            <div className="heading-area pl-lg-4 p-0">
              <h6 className="sub-title main-color">Basic info about componay</h6>
              <h2 className="title">Digital Creator &amp; Strategists</h2>
              <p className="paragraph">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                <br /><br />
                If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden the middle.</p>
            </div>
          </Col>
          <Col lg={6}>
            <Row className="d-flex align-items-lg-center">
              <Col md={6} className="order-lg-2 p-0">
                <div className="feature-item">
                  <i className="lni-bitbucket  f-icon" />
                  <h5 className="title">Development</h5>
                  <p>Simply dummy text of the print and typesetting industry lorem Ipsum has been standard.</p>
                  <a href="" className="lni-arrow-right r-icon" />
                </div>
                <div className="feature-item">
                  <i className="lni-cart-full f-icon" />
                  <h5 className="title">App Design</h5>
                  <p>Simply dummy text of the print and typesetting industry lorem Ipsum has been standard.</p>
                  <a href="" className="lni-arrow-right r-icon" />
                </div>
              </Col>
              <Col md={6} className="p-0">
                <div className="feature-item">
                  <i className="lni-graduation f-icon" />
                  <h5 className="title">UI / UX Design</h5>
                  <p>Simply dummy text of the print and typesetting industry lorem Ipsum has been standard.</p>
                  <a href="" className="lni-arrow-right r-icon" />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default About;