import { useEffect } from 'react';
import timelineImg from '../assets/img/timeline.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const Timeline = () => {
  useEffect(() => {
    const width = $(window).width();
    if (width && width < 780) {
      $('.timeline-sec').addClass("parallax-disable");
    } else {
      $('.timeline-sec').removeClass("parallax-disable");
      // parallax
      $('.timeline-sec').parallaxie({
        speed: 0.5,
        offset: -50
      });
    }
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
    background: `url("${timelineImg}")`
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
                  <h4 className="event-heading">Wedding Ceremony </h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22 , 2020 <span> at  4pm</span> </div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".2s">
                <div className="event-details">
                  <h4 className="event-heading">Lunch Time</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">Jan 22, 2020 <span> at  10pm</span></div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".6s">
                <div className="event-details">
                  <h4 className="event-heading">Party with Music</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">Jan 22, 2020 <span> at  1am</span></div>
                </div>
              </li>
              <li className="timeline-block simple-timeline wow fadeInLeft" data-wow-delay=".4s">
                <div className="event-details">
                  <h4 className="event-heading">Cake Cutting</h4>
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
                  <h4 className="event-heading">Reception Ceremony</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22, 2020 <span> at  3pm</span></div>
                </div>
              </li>
              <li className="timeline-block simple-timeline wow fadeInLeft" data-wow-delay=".12s">
                <div className="event-details">
                  <h4 className="event-heading">Dinner Time</h4>
                  <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit.</p>
                  <div className="event-time">May 22, 2020 <span> at  8pm</span></div>
                </div>
              </li>
              <li className="timeline-block inverse-timeline wow fadeInRight" data-wow-delay=".10s">
                <div className="event-details">
                  <h4 className="event-heading">Closing Ceremony</h4>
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
export default Timeline;