import { Col, Container, Row } from 'react-bootstrap';
import standlalone1 from '../assets/img/standalone-1.jpg';
import standlalone2 from '../assets/img/standalone-2.jpg';
import standlalone3 from '../assets/img/standalone-3.jpg';
const StandaloneContent = () => {
  return <section className="main-page">
      <Container>
        <div className="standalone-heading">
          <Row className="no-gutters">
            <Col xs={12} lg={8} className="offset-lg-2 col-md-10 offset-md-1 text-center wow fadeInDown" data-wow-delay="400ms">
              <p className="subheading">Most flexible one page</p>
              <h2 className="heading">Section Title</h2>
              <p className="text m-auto ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.</p>
            </Col>
          </Row>
        </div>
        <div className="standalone-area">
          <Row className="standalone-row align-items-center no-gutters">
            <Col lg={6} md={12} sm={12} xs={12} className="image hover-effect order-2 order-lg-1 wow fadeInLeft" data-wow-delay="300ms">
              <img src={standlalone1} alt="image" />
              <div className="standaloneoverlay overlayBottom" />
            </Col>
            <Col lg={6} md={12} sm={12} xs={12} className="text order-1 order-lg-2 wow fadeInRight " data-wow-delay="300ms">
              <p className="subheading">Most flexible one page</p>
              <h2 className="heading">Standalone Heading</h2>
              <p className="text m-auto ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin.</p>
            </Col>
          </Row>
          <Row className="standalone-row align-items-center no-gutters">
            <Col lg={6} md={12} sm={12} xs={12} className="text  wow fadeInLeft" data-wow-delay="300ms">
              <p className="subheading">Most flexible one page</p>
              <h2 className="heading">Standalone Heading</h2>
              <p className="text m-auto ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin.</p>
            </Col>
            <Col lg={6} md={12} sm={12} xs={12} className="image hover-effect  wow fadeInRight" data-wow-delay="300ms">
              <img src={standlalone2} alt="image" />
              <div className="standaloneoverlay overlayBottom" />
            </Col>
          </Row>
          <Row className="standalone-row align-items-center no-gutters">
            <Col lg={6} md={12} sm={12} xs={12} className="image hover-effect order-2 order-lg-1 wow fadeInLeft" data-wow-delay="300ms">
              <img src={standlalone3} alt="image" />
              <div className="standaloneoverlay overlayBottom" />
            </Col>
            <Col lg={6} md={12} sm={12} xs={12} className="text order-1 order-lg-2 wow fadeInRight" data-wow-delay="300ms">
              <p className="subheading">Most flexible one page</p>
              <h2 className="heading">Standalone Heading</h2>
              <p className="text m-auto ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin.</p>
            </Col>
          </Row>
        </div>
      </Container>
    </section>;
};
export default StandaloneContent;