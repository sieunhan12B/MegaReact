import { Col, Container, Row } from 'react-bootstrap';
import galleryThumb1 from '../assets/img/gallery-thumb1.jpg';
import galleryThumb4 from '../assets/img/gallery-thumb4.jpg';
import galleryThumb5 from '../assets/img/gallery-thumb5.jpg';
const StandaloneBlogs = () => {
  return <section className="main" id="main">
      <div className="blog-content padding-top padding-bottom">
        <Container>
          <Row className="no-gutters">
            <Col xs={12}>
              <div className="standalone-detail">
                <Row className="no-gutters">
                  <Col xs={12} md={10} className="offset-md-1 col-lg-8 offset-lg-2  text-center wow slideInUp" data-wow-duration="2s">
                    <p className="sub-heading text-center">Most flexible one page</p>
                    <h1 className="heading">Section Title</h1>
                    <p className="para_text m-auto">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.</p>
                  </Col>
                </Row>
              </div>
              <div className="standalone-area">
                <Row className="standalone-row align-items-center no-gutters">
                  <Col lg={6}>
                    <div className="blog-image wow hover-effect fadeInLeft">
                      <img src={galleryThumb1} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className=" stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center">Most flexible one page</p>
                      <h2 className="gradient-text1">Standalone Heading</h2>
                      <p className="para_text">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </Row>
                <div className="row standalone-row align-items-center no-gutters">
                  <Col lg={6} className=" order-lg-2">
                    <div className="blog-image wow hover-effect fadeInLeft">
                      <img src={galleryThumb5} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className=" stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center">Most flexible one page</p>
                      <h2 className="gradient-text1">Standalone Heading</h2>
                      <p className="para_text">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </div>
                <div className="row standalone-row align-items-center no-gutters">
                  <Col lg={6}>
                    <div className="blog-image wow hover-effect fadeInLeft">
                      <img src={galleryThumb4} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className=" stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center">Most flexible one page</p>
                      <h2 className="gradient-text1">Standalone Heading</h2>
                      <p className="para_text">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </section>;
};
export default StandaloneBlogs;