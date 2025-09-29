import { useEffect } from 'react';
import "@vendor/js/jquery.appear.js";
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide4 = () => {
  useEffect(() => {
    $(".progress-bar").each(function () {
      $(this).appear(function () {
        $(this).animate({
          width: $(this).attr("aria-valuenow") + "%"
        }, 3000);
      });
    });
    $('.count').each(function () {
      $(this).appear(function () {
        $(this).prop('Counter', 0).animate({
          Counter: $(this).text()
        }, {
          duration: 3000,
          easing: 'swing',
          step: function (now) {
            $(this).text(Math.ceil(now));
          }
        });
      });
    });
  }, []);
  return <section className="section bg-skills" id="page4">
      <div className="bg-overlay bg-black opacity-4" />
      <Container className="h-100">
        <Row className="h-100">
          <Col xs={12} className="my-auto">
            <Row>
              <Col md={6}>
                <ul className="team-progress text-left p-0 m-0">
                  <li className="progress-item">
                    <h6 className="text-white ">Project Management <span className="float-right"><b className="count text-white">90</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                  <li className="progress-item">
                    <h6 className="text-white">Web Consulting<span className="float-right"><b className="count text-white">75</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                  <li className="progress-item">
                    <h6 className="text-white">Web Consulting<span className="float-right"><b className="count text-white">62</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={62} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                </ul>
              </Col>
              <Col md={6}>
                <ul className="team-progress text-left p-0 m-0">
                  <li className="progress-item">
                    <h6 className="text-white">Project Management <span className="float-right"><b className="count text-white">90</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                  <li className="progress-item">
                    <h6 className="text-white">Web Consulting<span className="float-right"><b className="count text-white">75</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                  <li className="progress-item m-0">
                    <h6 className="text-white">Web Consulting<span className="float-right"><b className="count text-white">62</b>%</span></h6>
                    <div className="progress">
                      <span className="progress-bar" role="progressbar" aria-valuenow={62} aria-valuemin={0} aria-valuemax={100} />
                    </div>
                  </li>
                </ul>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide4;