import { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
const IndexAbout = () => {
  useEffect(() => {
    if ($('.about-sec').length) {
      const offset = $('#about-sec').offset();
      if (offset) {
        const aboutTarget = offset.top;
        const hash = window.location.hash;
        const target = $(hash);
        if (hash === "#about-sec") {
          const newHeights = aboutTarget - 951;
          if (target.length) {
            $('html,body').stop().animate({
              scrollTop: newHeights
            }, 'linear');
          }
        }
      }
    }
  }, []);
  return <section className="about-sec" id="about-sec">
      <div className="about-overlay" />
      <Container>
        <Row>
          <Col xs={12} lg={6} className="services-area padding-top padding-bottom">
            <div className="purple-overlay" />
            <div className="row no-gutters wow fadeInLeft">
              <Col xs={12} lg={6} className="services text-center">
                <div className="service-card">
                  <div className="icon-holder">
                    <i className="lni lni-briefcase" />
                  </div>
                  <h4 className="card-heading">Make Business</h4>
                </div>
              </Col>
              <Col xs={12} lg={6} className="services text-center">
                <div className="service-card">
                  <div className="icon-holder">
                    <i className="lni lni-bulb" />
                  </div>
                  <h4 className="card-heading">Agency Ideas</h4>
                </div>
              </Col>
              <Col xs={12} lg={6} className="services text-center">
                <div className="service-card">
                  <div className="icon-holder">
                    <i className="lni lni-heart" />
                  </div>
                  <h4 className="card-heading">Our Hardwork</h4>
                </div>
              </Col>
              <Col xs={12} lg={6} className="services text-center">
                <div className="service-card">
                  <div className="icon-holder">
                    <i className="las la-wallet" />
                  </div>
                  <h4 className="card-heading">Make Money</h4>
                </div>
              </Col>
            </div>
          </Col>
          <Col xs={12} lg={6} className="about-area padding-top padding-bottom text-center text-lg-left">
            <div className="about-content wow fadeInRight">
              <div className="about-inner-content">
                <h4 className="heading">WE ARE <span>DIGITAL AGENCY</span></h4>
                <p className="text">
                  Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.
                </p>
                <p className="text">
                  Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.
                </p>
                <a href="#about-sec" className="btn anim-btn rounded-pill">LEARN MORE
                  <span /><span /><span /><span />
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default IndexAbout;