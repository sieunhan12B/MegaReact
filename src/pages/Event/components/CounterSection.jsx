import { useEffect } from 'react';
import slider1 from '../assets/img/counter-slider1.jpg';
import '@vendor/js/parallaxie.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const CounterSection = () => {
  useEffect(() => {
    const windowWidth = $(window).width();
    if (windowWidth && windowWidth < 780) {
      $('.count-sec').addClass("parallax-disable");
      $('.timeline-sec').addClass("parallax-disable");
      $('.slide-sec').addClass("parallax-disable");
    } else {
      $('.count-sec').removeClass("parallax-disable");
      $('.timeline-sec').removeClass("parallax-disable");
      $('.slide-sec').removeClass("parallax-disable");
      // parallax
      $('.count-sec').parallaxie({
        speed: 0.5,
        offset: -250
      });
      $('.timeline-sec').parallaxie({
        speed: 0.5,
        offset: -50
      });
      $('.slide-sec').parallaxie({
        speed: 0.5,
        offset: -220
      });
    }
    $('.count-sec .count-content .count-li .num').each(function () {
      const count = $(this).children('[data-count]');
      $(this).mouseenter(function () {
        if (count.data('count') > 3) {
          count.prop('Counter', 0).animate({
            Counter: count.data('count')
          }, {
            duration: 800,
            easing: 'swing',
            step: function (now) {
              count.text(Math.ceil(now));
            }
          });
        } else {
          count.prop('Counter', 8).animate({
            Counter: count.data('count')
          }, {
            duration: 800,
            easing: 'swing',
            step: function (now) {
              count.text(Math.ceil(now));
            }
          });
        }
      });
    });
  }, []);
  return <div className="count-sec" id="count-sec" style={{
    background: `url("${slider1}")`
  }}>
      <div className="count-overlay" />
      <Container>
        <Row className="text-center count-content">
          <Col xs={12} lg={4} className="count-li">
            <h6 className="num"><span className="counter" data-count={68}>68</span>+</h6>
            <h4 className="heading">Victory Speaker</h4>
            <p className="text-des" />
            <span className="fly-line" />
          </Col>
          <Col xs={12} lg={4} className="count-li">
            <h6 className="num"><span className="counter" data-count={99}>99</span>+</h6>
            <h4 className="heading">International Speaker</h4>
            <span className="fly-line" />
          </Col>
          <Col xs={12} lg={4} className="count-li">
            <h6 className="num"><span className="counter" data-count={103}>103</span>+</h6>
            <h4 className="heading">Event Participants</h4>
            <span className="fly-line" />
          </Col>
        </Row>
      </Container>
    </div>;
};
export default CounterSection;