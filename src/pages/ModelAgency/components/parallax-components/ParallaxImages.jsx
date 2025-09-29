import { Col, Container, Row } from "react-bootstrap";
const ParallaxImages = () => {
  return <>
      <section id="home1" className="home parallax-img1">
        <div className="overlay" />
        <Container>
          <Row className="no-gutters height img-area">
            <Col xs={12} className="d-flex align-items-center justify-content-center justify-content-lg-start text-center text-lg-left">
              <div className="content-area">
                <div className="text-home">
                  <p className="sub-heading text-white">Hi I'm</p>
                  <h1 className="main-heading text-white mb-3">Jessica Warrior</h1>
                  <p className="sub-heading text-white mb-5">New York based model</p>
                  <a href="#home2" className="btn btn-large trans-btn white-btn">Learn More</a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="home2" className="home parallax-img2">
        <div className="overlay" />
        <Container>
          <Row className="no-gutters height img-area">
            <Col xs={12} className="d-flex align-items-center justify-content-center justify-content-lg-start text-center text-lg-left">
              <div className="content-area">
                <div className="text-home">
                  <p className="sub-heading text-white">The Essence of</p>
                  <h1 className="main-heading text-white mb-3">Modeling &amp; Fashion</h1>
                  <p className="sub-heading text-white mb-5">A lifetime experience</p>
                  <a href="#home3" className="btn btn-large trans-btn white-btn">Learn More</a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="home3" className="home parallax-img3">
        <div className="overlay" />
        <Container>
          <Row className="no-gutters height img-area">
            <Col xs={12} className="d-flex align-items-center justify-content-center justify-content-lg-start text-center text-lg-left">
              <div className="content-area">
                <div className="text-home text-white">
                  <p className="sub-heading">The Essence of</p>
                  <h1 className="main-heading">Natural Beauty</h1>
                  <p className="sub-heading mb-5">A surreal experience</p>
                  <a href="#about" className="btn btn-large trans-btn white-btn">Learn More</a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>;
};
export default ParallaxImages;