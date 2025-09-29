import aboutImg from '../assets/images/about-img.png';
import aboutBorder from '../assets/images/about-border.png';
import { Col, Container, Row } from 'react-bootstrap';
const AboutUs = () => {
  return <section className="about" id="about">
      <Container>

        <Row>
          <Col xs={12} md={10} lg={8} className="offset-md-1 offset-lg-2 text-center wow fadeIn" style={{
          visibility: 'visible',
          animationName: 'fadeIn'
        }}>
            <div className="heading-area d-inline-block">
              <div className="mb-4"><img src={aboutBorder} alt="About-line" /></div>
              <h6 className="sub-title alt-font text-sec">Top quality coffee</h6>
              <h2 className="title main-font text-main my-4">Best Coffee in Town</h2>
              <p className="paragraph alt-font text-sec">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.</p>
            </div>
          </Col>
        </Row>

        <Row className="align-items-center">

          <Col lg={4} className="mb-5 mb-lg-0 wow fadeInLeft" data-wow-duration="1s" data-wow-delay=".5s">

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-coffee-cup" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">We are food lovers</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-fresh-juice" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">Diversity in food</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-emoji-smile" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">100% Free Delivery</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>
          </Col>

          <Col lg={4} className="mb-5 mb-lg-0 wow fadeInUp" data-wow-duration="1s" data-wow-delay="1s">

            <div className="app-image">
              <img src={aboutImg} alt="image" />
            </div>
          </Col>

          <Col lg={4} className="wow fadeInRight" data-wow-duration="1s" data-wow-delay=".5s">

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-coffee-cup" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">We are food lovers</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-juice" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">Diversity in food</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>

            <Row className="app-feature">
              <Col xs={12} lg={2} className="p-lg-0">
                <i className="lni lni-emoji-smile" />
              </Col>
              <Col xs={12} lg={10} className="p-lg-0">
                <h4 className="mb-3">100% Free Delivery</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutUs;