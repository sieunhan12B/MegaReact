import { Link } from 'react-router-dom';
import standaloneImg from '../assets/img/standalone-img.png';
import { Col, Container, Row } from 'react-bootstrap';
const StandaloneBanner = () => {
  return <section className="header" id="home">
      <Container>
        <Row className="no-gutters">
          <Col lg={6} md={12} sm={12} className="header-text wow fadeInLeft" data-wow-delay="1000ms">
            <h2>Standalone Page</h2>
            <ul className="page-breadcrumb ">
              <li><Link to="skincare"><i className="fas fa-home" />Home <i className="fas fa-angle-double-right white-icon" /></Link></li>
              <li>StandAlone</li>
            </ul>
          </Col>
          <Col lg={6} md={12} sm={12} className="header-img wow fadeInRight" data-wow-delay="1000ms">
            <img src={standaloneImg} alt="img" />
          </Col>
        </Row>
      </Container>
    </section>;
};
export default StandaloneBanner;