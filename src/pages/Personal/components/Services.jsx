import { useEffect } from 'react';
import serviceImg from '../assets/img/service-image.jpg';
import '@vendor/js/jquery.appear.js';
import { Col, Container, Row } from 'react-bootstrap';
const Services = () => {
  useEffect(() => {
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
    $(".progress-bar").each(function () {
      $(this).appear(function () {
        $(this).animate({
          width: $(this).attr("aria-valuenow") + "%"
        }, 3000);
      });
    });
  }, []);
  return <section id="services" className="pt-page-3 vh-100 align-items-center d-flex" data-id="services">
      <Container>
        <Row className="align-items-lg-center">
          <Col lg={5} className="pr-lg-5">
            <div className="heading-area">
              <h6 className="sub-title main-color">45+ Year Of Experience</h6>
              <h2 className="title">Our Services &amp; Skills</h2>
            </div>
            <ul className="services-skill text-left">
              <li className="progress-item">
                <h6>Development<span className="float-right"><b className="count">80</b>%</span></h6>
                <div className="progress">
                  <span className="progress-bar" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </li>
              <li className="progress-item">
                <h6>Development<span className="float-right"><b className="count">80</b>%</span></h6>
                <div className="progress">
                  <span className="progress-bar" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </li>
              <li className="progress-item">
                <h6>Web Design<span className="float-right"><b className="count">75</b>%</span></h6>
                <div className="progress">
                  <span className="progress-bar" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </li>
              <li className="progress-item">
                <h6>UI / UX Design<span className="float-right"><b className="count">75</b>%</span></h6>
                <div className="progress">
                  <span className="progress-bar" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </li>
            </ul>
            <div className="counter-area">
              <div className="counters">
                <i className="lni-apartment c-icon" />
                <div className="content">
                  <h4 className="m-0"><span className="count">35</span>M</h4>
                  <p>Customer</p>
                </div>
              </div>
              <div className="counters">
                <i className="lni-calculator c-icon" />
                <div className="content">
                  <h4 className="m-0"><span className="count">70</span>K</h4>
                  <p>Projects</p>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={7}>
            <div className="services-about">
              <img className="service-image" src={serviceImg} alt="image" />
              <div className="content">
                <p>Any desktop publishing packages and web page is a editors now use Lorem Ipsum as their default model text, and a search for their infancy.
                  <br /><br />
                  any desktop publishing packages and web page editors now use.</p>
                <h5 className="mb-1">Harry Watson</h5>
                <span>CEO, Abacus Studio</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Services;