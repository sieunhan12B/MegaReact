import { Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
const AboutContent = () => {
  return <div className="main-content">
      <section id="bg-booking-img" className="bg-booking-img banner-sec text-center text-lg-left">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="banner-content">
                <h4 className="banner-heading">About Us</h4>
                <div className="crumbs">
                  <nav aria-label="breadcrumb" className="breadcrumb-items">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item"><Link to="/model-agency"><i className="las la-home" /> Home</Link></li>
                      <li className="breadcrumb-item"><Link to="/model-agency/about">About Us</Link></li>
                    </ol>
                  </nav>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="about" className="about">
        <Container>
          <Row>
            <Col xs={12} lg={6} className="margin-top-125">
              <div className="about-text text-center text-lg-left">
                <h6 className="heading">Basic info about us</h6>
                <h1 className="main-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h1>
              </div>
            </Col>
            <Col xs={12} lg={6} className="text-center text-lg-left">
              <p className="sub-heading">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin. Quisque vitae sodales lectus.
                <br /><br />
                Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. Vestibulum auctor nunc vitae diam eleifend, in maximus metus sollicitudin.</p>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="services" className="services">
        <Container>
          <Row>
            <Col sm={12} lg={4} className="mt-sm-0 mt-md-0 mt-lg-0 mb-5 mb-md-3 mb-lg-0">
              <Card className="text-center">
                <div className="feature-icon text-center">
                  <i className="las la-hand-holding-heart bg-feature-icon trans" />
                </div>
                <Card.Body>
                  <h2 className="card-title text-grey">Profiles</h2>
                  <p className="card-text">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col sm={12} lg={4} className="mt-5 mt-md-0 mt-lg-0 mb-5 mb-md-0 mb-lg-0">
              <Card className="text-center">
                <div className="feature-icon text-center">
                  <i className="las la-spa bg-feature-icon" />
                </div>
                <Card.Body>
                  <h2 className="card-title text-grey">Casting</h2>
                  <p className="card-text sub-heading">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col sm={12} lg={4} className="mt-5 mt-md-5 mt-lg-0">
              <Card className="text-center">
                <div className="feature-icon text-center">
                  <i className="las la-magic bg-feature-icon" />
                </div>
                <Card.Body>
                  <h2 className="card-title text-grey">Training</h2>
                  <p className="card-text sub-heading">Lorem ipsum dolor sit amet, adipi elit et dolore magna, sed do incididunt adipi elit et dolore magna.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
      {/* START MAP SECTION  */}
      <section id="video" className="video bg-video-img">
        <div className="overlay1">
          <Container>
            <Row>
              <div className="col-12 d-flex justify-content-center align-items-center">
                <div className="video-btn">
                  <a data-fancybox href="https://vimeo.com/100899265"><i className="las la-play play-btn text-white" /></a>
                </div>
              </div>
            </Row>
          </Container>
        </div>
      </section>
      <section id="booking" className="booking">
        <Container>
          <Row>
            <Col xs={12} lg={10} className="offset-lg-1 wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1.3s" style={{
            visibility: 'visible',
            animationDelay: '700ms',
            animationName: 'fadeInUp'
          }}>
              <div className="booking_text text-center">
                <h6 className="heading text-white">Apply Now</h6>
                <h1 className="main-heading text-white mb-3">Become a Model</h1>
                <p className="sub-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                  labore et dolore magna aliqua. Ut enim veniam, quis nostrud exercitation consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.</p>
                <Link to="/model-agency/contact" className="btn btn-large trans-btn white-btn">Apply Now</Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="footer" className="footer light-dark-bg">
        <Container>
          <Row>
            <Col xs={12} className="text-center">
              <ul className="footer_ul">
                <li className="footer_list"><i className="lab la-facebook-f" /></li>
                <li className="footer_list"><i className="lab la-twitter" /></li>
                <li className="footer_list"><i className="lab la-google-plus" /></li>
                <li className="footer_list"><i className="lab la-linkedin-in" /></li>
                <li className="footer_list"><i className="lab la-instagram" /></li>
                <li className="footer_list"><i className="las la-envelope" /></li>
              </ul>
              <p className="info footer_text text-brown"><i className="far fa-copyright" />{new Date().getFullYear()} MegaOne. Made with love by Coderthemes</p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>;
};
export default AboutContent;