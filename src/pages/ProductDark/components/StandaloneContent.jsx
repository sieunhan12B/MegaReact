import { Col, Container, Row } from 'react-bootstrap';
import standalone1 from '../assets/img/standalone-img1.jpg';
import standalone2 from '../assets/img/standalone-img2.jpg';
import standalone3 from '../assets/img/standalone-img3.jpg';
const StandaloneContent = () => {
  return <section className="main standalone" id="main">
      <div className="blog-content">
        <Container>
          <Row className="no-gutters">
            <Col xs={12}>
              <div className="standalone-detail">
                <div className="row no-gutters">
                  <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2  text-center wow slideInUp" data-wow-duration="2s">
                    <p className="sub-heading text-center text-orange">Most flexible one page</p>
                    <h1 className="heading text-white">Section Title</h1>
                    <p className="para_text m-auto">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.</p>
                  </div>
                </div>
              </div>
              <div className="standalone-area">
                <div className="row standalone-row align-items-center no-gutters">
                  <div className="col-lg-6">
                    <div className="blog-image wow hover-effect fadeInLeft image">
                      <img src={standalone1} alt="image" />
                    </div>
                  </div>
                  <div className="col-lg-6 stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center text-orange">Most flexible one page</p>
                      <h2 className="heading-text text-white">Standalone Heading</h2>
                      <p className="para_text">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </div>
                </div>
                <div className="row standalone-row align-items-center no-gutters">
                  <div className="col-lg-6 order-lg-2">
                    <div className="blog-image wow hover-effect fadeInRight text-center text-lg-right image">
                      <img src={standalone2} alt="image" />
                    </div>
                  </div>
                  <div className="col-lg-6 stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center text-orange">Most flexible one page</p>
                      <h2 className="heading-text text-white">Standalone Heading</h2>
                      <p className="para_text">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </div>
                </div>
                <div className="row standalone-row align-items-center no-gutters">
                  <div className="col-lg-6">
                    <div className="blog-image wow hover-effect fadeInLeft image">
                      <img src={standalone3} alt="image" />
                    </div>
                  </div>
                  <div className="col-lg-6 stand-img-des">
                    <div className="d-inline-block">
                      <p className="sub-heading text-center text-orange">Most flexible one page</p>
                      <h2 className="heading-text text-white">Standalone Heading</h2>
                      <p className="para_text text-grey">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </section>;
};
export default StandaloneContent;