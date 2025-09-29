import { Col, Container, Row } from 'react-bootstrap';
import standalone1 from '../assets/images/standalone-1.jpg';
import standalone2 from '../assets/images/standalone-2.jpg';
import standalone3 from '../assets/images/standalone-3.jpg';
const StandaloneContent = () => {
  return <section className="main standalone" id="main">

      <div className="blog-content">
        <Container>
          <div className="row no-gutters">
            <Col xs={12}>

              <div className="standalone-detail">
                <Row className="no-gutters">
                  <Col xs={12} md={10} className="offset-md-1 col-lg-8 offset-lg-2  text-center wow slideInUp" data-wow-duration="2s">
                    <p className="sub-heading text-center ">Most flexible one page</p>
                    <h1 className="heading ">Section Title</h1>
                    <p className="para_text m-auto ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus. Nam porttitor justo sed mi finibus, vel tristique risus faucibus.</p>
                  </Col>
                </Row>
              </div>
              <div className="standalone-area">

                <Row className="standalone-row align-items-center no-gutters">
                  <Col lg={6}>
                    <div className="blog-image wow hover-effect fadeInLeft image">
                      <img src={standalone1} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className="stand-img-des">
                    <div className="d-inline-block">
                      <h3 className="sub-heading sub_heading text-center text-blue">Most flexible one page</h3>
                      <h2 className="heading-text text-orang">Standalone Heading</h2>
                      <p className="para_text p-text ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </Row>

                <Row className="standalone-row align-items-center no-gutters">
                  <Col lg={6} className="order-lg-2">
                    <div className="blog-image wow hover-effect fadeInRight text-center text-lg-right image">
                      <img src={standalone2} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className="stand-img-des">
                    <div className="d-inline-block">
                      <h3 className="sub-heading sub_heading-2 text-center text-blue">Most flexible one page</h3>
                      <h2 className="heading-text text-orang">Standalone Heading</h2>
                      <p className="para_text p-text-2">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </Row>

                <Row className="standalone-row align-items-center no-gutters">
                  <Col lg={6}>
                    <div className="blog-image wow hover-effect fadeInLeft image">
                      <img src={standalone3} alt="image" />
                    </div>
                  </Col>
                  <Col lg={6} className="stand-img-des">
                    <div className="d-inline-block">
                      <h3 className="sub-heading sub_heading-3 text-center text-blue ">Most flexible one page</h3>
                      <h2 className="heading-text text-orang">Standalone Heading</h2>
                      <p className="para_text ">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. </p>
                    </div>
                  </Col>
                </Row>
              </div>

            </Col>
          </div>
          <Row className="padding-top">
            <Col lg={6}>
              <div className="footer-social">
                <ul className="list-unstyled">
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-facebook-f" /></a></li>
                  <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-twitter" /></a></li>
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-google-plus-g" /></a></li>
                  <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-linkedin-in" /></a></li>
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-instagram" /></a></li>
                  <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-pinterest-p" /></a></li>
                </ul>
              </div>
            </Col>

            <Col lg={6}>
              <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="">Coderthemes</a>
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </section>;
};
export default StandaloneContent;