import { Col, Container, Row } from 'react-bootstrap';
import serviceImg from '../assets/img/service-img.jpg';
const Services = () => {
  return <section className="services-sec padding-top padding-bottom-half" id="services-sec">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} lg={6}>
            <div className="heading-area">
              <h4 className="heading wow slideInLeft">creative team in market.</h4>
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div className="image-holder wow slideInRight">
              <img src={serviceImg} alt="service-img" />
            </div>
          </Col>
          <Col xs={12} className="padding-top-half">
            <ul className="services-boxes">
              <li className="service-card left wow slideInLeft">
                <div className="icon-holder"><i className="lni lni-bulb" /></div>
                <p className="text">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
              </li>
              <li className="service-card right d-block text-center wow slideInRight">
                <div className="icon-holder"><i className="lni lni-briefcase" /></div>
                <p className="text">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
              </li>
              <li className="service-card left icon-right text-center text-lg-right wow slideInLeft">
                <p className="text order-2 order-lg-1">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.</p>
                <div className="icon-holder order-1 order-lg-2"><i className="lni lni-heart" /></div>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Services;