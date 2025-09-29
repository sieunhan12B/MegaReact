import { useEffect, useRef } from 'react';
import '@vendor/js/jquery.appear';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide2 = () => {
  const aboutSecRef = useRef(null);
  // const isOnScreen = useOnScreen(aboutSecRef)
  // console.log('is on screen', isOnScreen)
  useEffect(() => {
    // if (isOnScreen) {
    $(".progress-bar").each(function () {
      // TODO fix animation issue
      $(this).appear(function () {
        $(this).animate({
          width: $(this).attr("aria-valuenow") + "%"
        }, 2000);
      });
    });
    // }
  }, []);

  // if (isOnScreen) {
  //   $(".progress-bar").each(function () {
  //     // TODO fix this error
  //     $(this).appear(function () {
  //       $(this).animate({ width: $(this).attr("aria-valuenow") + "%" }, 2000)
  //     })
  //   })
  // }

  return <section ref={aboutSecRef} className="section slide2 skills" id="about">
      <Container>
        <Row className="pb-5">
          <Col xs={12} md={7} className="pl-md-0">
            <h3 className="main-font text-uppercase"><span className="text-yellow d-block"> Product Designer &amp; </span> <span> Digital Creative Director </span></h3>
            <p className="py-2 alt-font">Specialized in UI/UX, Branding and digital designs.</p>
          </Col>
          <Col xs={12} md={5} className="text-md-right pt-4 pt-md-0">
            <h2 className="m-0 text-yellow main-font">12+</h2>
            <p className="alt-font">Years of Experience</p>
          </Col>
        </Row>
        <Row className="pt-md-5 skill-box">
          <Col xs={12} md={6}>
            <Row>
              <Col xs={12} md={6} className="text-center text-md-left pl-md-0">
                <h4 className="main-font text-yellow skill">WEB DESIGN</h4>
                <p className="alt-font text-white mt-3">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit.</p>
              </Col>
              <Col xs={12} md={6} className="pt-md-0 pr-md-0 text-center text-md-left">
                <h4 className="main-font text-yellow skill">MARKETING</h4>
                <p className="alt-font text-white mt-3">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit.</p>
              </Col>
            </Row>
            <Row className="mt-5">
              <Col xs={12} md={6} className="text-center text-md-left pl-md-0">
                <h4 className="main-font text-yellow skill">DEVELOPMENT</h4>
                <p className="alt-font text-white mt-3">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit.</p>
              </Col>
              <Col xs={12} md={6} className="pt-5 pt-md-0 text-center text-md-left pr-md-0">
                <h4 className="main-font text-yellow skill">DIGITAL MEDIA</h4>
                <p className="alt-font text-white mt-3">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit.</p>
              </Col>
            </Row>
          </Col>
          <Col xs={12} md={5} className="offset-md-1 text-left pr-md-0 bars-section">
            <ul className="progress-bar-side">
              <li className="custom-progress text-white">
                <h6 className="mb-0 text-capitalize mons-font">Adobe Photoshop<span className="float-right"><b className="numscroller">96</b>%</span></h6>
                <div className="progress">
                  <div className="progress-bar bg-yellow" role="progressbar" aria-valuenow={96} aria-valuemin={0} aria-valuemax={100}>
                  </div>
                </div>
              </li>
              <li className="custom-progress text-white">
                <h6 className="mb-0 text-capitalize mons-font">HTML / WordPress<span className="float-right"><b className="numscroller">92</b>%</span></h6>
                <div className="progress">
                  <div className="progress-bar bg-yellow" role="progressbar" aria-valuenow={92} aria-valuemin={0} aria-valuemax={100}>
                  </div>
                </div>
              </li>
              <li className="custom-progress text-white">
                <h6 className="mb-0 text-capitalize mons-font">Development<span className="float-right"><b className="numscroller">90</b>%</span></h6>
                <div className="progress">
                  <div className="progress-bar bg-yellow" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                  </div>
                </div>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide2;