import { useEffect } from 'react';
import "../assets/js/circle-progress.min.js";
import "@vendor/js/jquery.appear.js";
import { Col, Container, Row } from 'react-bootstrap';
const AgencyStats = () => {
  useEffect(() => {
    $(".circular-wrap").appear(function () {
      $(".circle").circleProgress({
        size: 210,
        lineCap: "round",
        fill: {
          gradient: ["#f71c52", "#554c86"]
        }
      });
    });
    $(".circular-wrap.dark").appear(function () {
      $('.myskill').circleProgress({
        lineCap: "round",
        size: 200
      });
    });
  }, []);
  return <section className="stats-sec padding-top padding-bottom" id="stats-sec">
      <Container>
        <Row>
          <Col xs={12} className="stats-heading-area text-center">
            <span className="sub-heading">Lorem ipsum is simply dummy text </span>
            <h4 className="heading">AGENCY STATS &amp; FACTS</h4>
            <p className="text">
              Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy. Lorem ipsum is simply dummy text of the printing and typesetting.
            </p>
          </Col>
        </Row>
        <Row className="circular-wrap text-center">
          <Col xs={12} lg={4} className="wow bounceIn">
            <div id="circle" className="circle" data-value="0.77">
              <h6 className="counter-num">257%</h6>
            </div>
            <h4 className="darkcolor">Increase in Sales year on year</h4>
          </Col>
          <Col xs={12} lg={4} className="wow bounceIn">
            <div id="circletwo" className="circle" data-value="0.96">
              <h6 className="counter-num">96%</h6>
            </div>
            <h4 className="darkcolor">Recommendation rate over the year</h4>
          </Col>
          <Col xs={12} lg={4} className="wow bounceIn">
            <div id="circlethree" className="circle" data-value="0.75">
              <h6 className="counter-num">317%</h6>
            </div>
            <h4 className="darkcolor">New ventures we became part of</h4>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AgencyStats;