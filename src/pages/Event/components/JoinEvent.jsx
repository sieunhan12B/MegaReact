import g2Img from '../assets/img/g2.1.jpg';
import g6Img from '../assets/img/g6.jpg';
import g3Img from '../assets/img/g3.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const JoinEvent = () => {
  return <div className="event-info">
      <Container>
        <Row>
          <Col xs={12} lg={6} className="detail-info text-center text-lg-left wow fadeInLeft">
            <span className="sub-heading">Join Event</span>
            <h4 className="heading">About the Gala Event</h4>
            <span className="fly-line" />
            <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting Donec pulvinar mi sit. Lorem is simply dummy text of the printing and that typesetting Donec pulvi mi sit. Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Aliquam erat volutpat.</p>
            <Row className="location-details">
              <Col xs={12} md={6}>
                <div className="media">
                  <i className="las la-microphone-alt d-none d-lg-block" />
                  <div className="media-body">
                    <h5 className="mt-0">Speakers</h5>
                    <p>Professional Speakers, 157</p>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="media">
                  <i className="lab la-teamspeak d-none d-lg-block" />
                  <div className="media-body">
                    <h5 className="mt-0">Tickets</h5>
                    <p>1200 Tickets Remaining</p>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="media">
                  <i className="las la-map-marker d-none d-lg-block" />
                  <div className="media-body">
                    <h5 className="mt-0">Where</h5>
                    <p>Manchester, USA</p>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="media">
                  <i className="las la-globe d-none d-lg-block" />
                  <div className="media-body">
                    <h5 className="mt-0">When</h5>
                    <p>January 5 to 9, 2021</p>
                  </div>
                </div>
              </Col>
            </Row>
            <a className="btn anim-btn rounded-pill" href="#">Buy Tickets
              <span /><span /><span /><span /><span />
            </a>
          </Col>
          <Col xs={12} lg={6} className="img-gallery wow fadeInRight">
            <Row className="no-gutters">
              <Col xs={12} md={6} className="order-1 order-md-1 pr-md-1">
                <div className="hover-effect">
                  <img src={g2Img} alt="gallery" />
                </div>
              </Col>
              <Col xs={12} md={6} className="order-3 order-md-2 mt-2 mt-md-0 pl-md-1">
                <div className="hover-effect">
                  <img src={g6Img} alt="gallery" />
                </div>
              </Col>
              <Col xs={12} md={6} className="order-2 order-md-3 mt-2">
                <div className="hover-effect">
                  <img src={g3Img} alt="gallery" />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default JoinEvent;