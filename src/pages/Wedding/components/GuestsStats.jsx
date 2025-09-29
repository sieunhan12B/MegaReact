import { Col, Container, Row } from 'react-bootstrap';
import speakerBg from '../assets/img/speaker_bg.png';
const GuestsStats = () => {
  return <div className="stats-sec" id="stats-sec" style={{
    background: `url("${speakerBg}")`
  }}>
      <Container>
        <Row>
          <Col xs={12} className="text-center timeline-heading">
            <span className="sub-heading">Join The Ceremony</span>
            <h4 className="large-heading">Be Our Guest</h4>
            <span className="fly-line" />
          </Col>
        </Row>
        <ul className="text-center stats-content">
          <li>
            <div className="stats-li">
              <i className="las la-users" />
              <h6 className="num"><span className="counter" data-count={68}>245</span></h6>
              <h4 className="heading">Guests</h4>
            </div>
          </li>
          <li>
            <div className="stats-li">
              <i className="las la-glass-cheers" />
              <h6 className="num"><span className="counter" data-count={99}>230</span></h6>
              <h4 className="heading">Attend</h4>
            </div>
          </li>
          <li>
            <div className="stats-li">
              <i className="las la-female" />
              <h6 className="num"><span className="counter" data-count={103}>87</span></h6>
              <h4 className="heading">Bridesmaids</h4>
            </div>
          </li>
          <li>
            <div className="stats-li">
              <i className="las la-user-tie" />
              <h6 className="num"><span className="counter" data-count={103}>70</span></h6>
              <h4 className="heading">Groomsmen</h4>
            </div>
          </li>
        </ul>
      </Container>
    </div>;
};
export default GuestsStats;