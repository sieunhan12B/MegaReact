import { useEffect } from 'react';
import '@vendor/js/jquery.appear.js';
import { Col, Container, Row } from 'react-bootstrap';
const ProductStats = () => {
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
  }, []);
  return <section className="counter">
      <Container className="position-relative">
        <Row className="align-items-end">
          <Col xs={12} md={12} lg={6} className="wow slideInLeft mb-0 mb-md-5 mb-lg-0" data-wow-duration="1s" data-wow-delay=".1s">
            <div className="counter-content">
              <h3 className="my-3">Stats &amp; Features</h3>
              <p className="alt-font">This is Photoshop's version  of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit.</p>
            </div>
          </Col>
          <Col xs={12} md={12} lg={6} className="text-center wow slideInRight" data-wow-duration="1s" data-wow-delay=".1s">
            <Row className="mt-5 mt-md-0">

              <Col xs={12} md={4}>
                <div className="parallax-box">
                  <i className="lni lni-handshake" />
                  <h2 className="count">4500</h2>
                  <h5>Sold Out</h5>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="parallax-box">
                  <i className="lni lni-emoji-smile" />
                  <h2 className="count">9500</h2>
                  <h5>Satisfied Customers</h5>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="parallax-box">
                  <i className="lni lni-tab" />
                  <h2 className="count">6000</h2>
                  <h5>Main Features</h5>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ProductStats;