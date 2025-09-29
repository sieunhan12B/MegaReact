import { useEffect } from 'react';
import countdownImg from '../assets/img/countdown.jpg';
import '@vendor/js/parallaxie.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Countdown = () => {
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
    const countDownDate1 = new Date("Apr 29, 2020 15:37:25").getTime();

    // Update the count down every 1 second
    const intervalInstance = setInterval(function () {
      const now1 = new Date().getTime();
      // Find the distance between now and the count down date
      const distance1 = countDownDate1 - now1;

      // Time calculations for days, hours, minutes and seconds
      const newdays = Math.floor(distance1 / (1000 * 60 * 60 * 24));
      const newhours = Math.floor(distance1 % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
      const newminutes = Math.floor(distance1 % (1000 * 60 * 60) / (1000 * 60));
      const newseconds = Math.floor(distance1 % (1000 * 60) / 1000);
      if (newdays < 10) {
        $(".day-sec .days").html("0" + newdays);
      }
      if (newdays <= 0) {
        $(".day-sec .days").html("00");
      } else {
        $(".day-sec .days").html(newdays.toString());
      }
      if (newhours < 10) {
        $(".hour-sec .hours").html("0" + newhours);
      }
      if (newhours <= 0) {
        $(".hour-sec .hours").html("00");
      } else {
        $(".hour-sec .hours").html(newhours.toString());
      }
      if (newminutes < 10) {
        $(".min-sec .minutes").html("0" + newminutes);
      }
      if (newminutes <= 0) {
        $(".min-sec .minutes").html("00");
      } else {
        $(".min-sec .minutes").html(newminutes.toString());
      }
      if (newseconds < 10) {
        $(".sec-sec .sec").html("0" + newseconds);
      }
      if (newseconds <= 0) {
        $(".sec-sec .sec").html("00");
      } else {
        $(".sec-sec .sec").html(newseconds.toString());
      }
    }, 1000);
    return () => clearInterval(intervalInstance);
  }, []);
  return <div className="count-down-area count-sec" id="count-down-area" style={{
    background: `url("${countdownImg}")`
  }}>
      <div className="count-overlay" />
      <Container>
        <Row className="no-gutters text-center">
          <Col xs={12} lg={3} className="day-sec">
            <h4 className="days">40</h4><span>Days</span>
          </Col>
          <Col xs={12} lg={3} className="hour-sec">
            <h4 className="hours">24</h4><span>Hours</span>
          </Col>
          <Col xs={12} lg={3} className="min-sec">
            <h4 className="minutes">30</h4><span>Minutes</span>
          </Col>
          <Col xs={12} lg={3} className="sec-sec">
            <h4 className="sec">60</h4><span>Seconds</span>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default Countdown;