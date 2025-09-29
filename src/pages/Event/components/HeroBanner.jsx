import { Col, Container, Row } from 'react-bootstrap';
import standaloneImg from '../assets/img/standalone.jpg';
const HeroBanner = () => {
  return <div className="slide-sec" id="slide-sec" style={{
    background: `url("${standaloneImg}")`
  }}>
      <div className="slider-overlay" />
      <Container>
        <Row>
          <Col xs={12} className="slide-content text-center">
            <h4 className="slide-heading">About Event.</h4>
            <p className="text-des">Lorem Ipsum is simply dummy text of the printing and that typesetting.</p>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default HeroBanner;