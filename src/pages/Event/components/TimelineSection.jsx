import { useEffect } from 'react';
import timeline5 from '../assets/img/timeline5.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const TimelineSection = () => {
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
    const width = $(window).width();
    if (width && width < 768) {
      $('.timeline-sec .timeline-block.simple-timeline').addClass('in-time');
      $('.timeline-sec .timeline-block.in-time').removeClass('simple-timeline');
      $('.timeline-sec .timeline-block.in-time').addClass('inverse-timeline');
    } else {
      $('.timeline-sec .timeline-block.in-time').removeClass('inverse-timeline');
      $('.timeline-sec .timeline-block.in-time').addClass('simple-timeline');
      $('.timeline-sec .timeline-block.simple-timeline').removeClass('in-time');
    }
  }, []);
  return <div className="timeline-sec" id="timeline-sec" style={{
    background: `url("${timeline5}")`
  }}>
      <div className="timeline-overlay" />
      <Container>
        <Row>
          <Col xs={12} className="text-center timeline-heading">
            <span className="sub-heading">Join the event</span>
            <h4 className="large-heading">Event Timeline</h4>
            <span className="fly-line" />
          </Col>
          <Col xs={12}>
            <Row className="timeline-year">
              <Col xs={12}>
                <div className="t-year">
                  <h4 className="heading">Day 1</h4>
                </div>
              </Col>
            </Row>
            <ul className="timeline">
              <li className="timeline-block simple-timeline wow fadeInLeft">
                <div className="event-details">
                  <h4 className="event-heading">Gala Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22 , 2020 <span> at  4pm</span> </div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".2s">
                <div className="event-details">
                  <h4 className="event-heading">Spoarts Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">Jan 22, 2020 <span> at  10pm</span></div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".6s">
                <div className="event-details">
                  <h4 className="event-heading">Spoarts Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">Jan 22, 2020 <span> at  1am</span></div>
                </div>
              </li>
              <li className="timeline-block simple-timeline wow fadeInLeft" data-wow-delay=".4s">
                <div className="event-details">
                  <h4 className="event-heading">Gala Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22, 2020 <span> at  6pm</span></div>
                </div>
              </li>
            </ul>
            <Row className="timeline-year">
              <Col xs={12}>
                <div className="t-year">
                  <h4 className="heading">Day 2</h4>
                </div>
              </Col>
            </Row>
            <ul className="timeline">
              <li className="timeline-block simple-timeline wow fadeInLeft" data-wow-delay=".8s">
                <div className="event-details">
                  <h4 className="event-heading">Gala Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22, 2020 <span> at  3pm</span></div>
                </div>
              </li>
              <li className="timeline-block simple-timeline wow fadeInLeft" data-wow-delay=".12s">
                <div className="event-details">
                  <h4 className="event-heading">Gala Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22, 2020 <span> at  8pm</span></div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".10s">
                <div className="event-details">
                  <h4 className="event-heading">Spoarts Event</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">Jan 22, 2020 <span> at  5pm</span></div>
                </div>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default TimelineSection;