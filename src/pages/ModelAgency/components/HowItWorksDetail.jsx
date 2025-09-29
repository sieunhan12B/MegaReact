import { Col, Row } from 'react-bootstrap';
import service1Img from '../assets/img/service1.jpg';
import service2Img from '../assets/img/service2.jpg';
import service3Img from '../assets/img/service3.jpg';
import service4Img from '../assets/img/service4.jpg';
const HowItWorksDetail = () => {
  return <section id="detail_process" className="detail-process">
      <Row className="no-gutters">
        <Col sm={12} lg={6} className="overflow-hidden">
          <div className="process_image figure">
            <img src={service1Img} alt="process image" />
          </div>
        </Col>
        <Col sm={12} lg={6} className="margin-col">
          <div className="process_text wow slideInRight" data-wow-delay="900ms" data-wow-duration="0.8s" style={{
          visibility: 'visible',
          animationDelay: '700ms',
          animationName: 'slideInRight'
        }}>
            <p className="sub-heading text-brown">Our Services</p>
            <h1 className="main_heading margin_heading heading_font_sm width text-brown">Lorem ipsum dol consectetur</h1>
            <p className="info info_width">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim veniam, quis nostrud elit, sed do eiusmod tempor incididunt ut.</p>
          </div>
        </Col>
      </Row>
      <Row className="no-gutters">
        <Col sm={12} lg={6} className="order-lg-2 overflow-hidden">
          <div className="process_image figure">
            <img src={service2Img} alt="process image" />
          </div>
        </Col>
        <Col sm={12} lg={6} className="order-lg-1 margin-col">
          <div className="process_text wow slideInLeft" data-wow-delay="900ms" data-wow-duration="0.8s" style={{
          visibility: 'visible',
          animationDelay: '700ms',
          animationName: 'slideInLeft'
        }}>
            <p className="sub-heading text-brown">Our Services</p>
            <h1 className="main_heading margin_heading heading_font_sm width text-brown">Lorem ipsum dol consectetur</h1>
            <p className="info info_width">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim veniam, quis nostrud elit, sed do eiusmod tempor incididunt ut.</p>
          </div>
        </Col>
      </Row>
      <Row className="no-gutters">
        <Col sm={12} lg={6} className="overflow-hidden">
          <div className="process_image figure">
            <img src={service3Img} alt="process image" />
          </div>
        </Col>
        <Col sm={12} lg={6} className="margin-col">
          <div className="process_text wow slideInRight" data-wow-delay="900ms" data-wow-duration="0.8s" style={{
          visibility: 'visible',
          animationDelay: '700ms',
          animationName: 'slideInRight'
        }}>
            <p className="sub-heading text-brown">Our Services</p>
            <h1 className="main_heading margin_heading heading_font_sm width text-brown">Lorem ipsum dol consectetur</h1>
            <p className="info info_width">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim veniam, quis nostrud elit, sed do eiusmod tempor incididunt ut.</p>
          </div>
        </Col>
      </Row>
      <Row className="no-gutters">
        <Col sm={12} lg={6} className="order-lg-2 overflow-hidden">
          <div className="process_image figure">
            <img src={service4Img} alt="process image" />
          </div>
        </Col>
        <Col sm={12} lg={6} className="order-lg-1 margin-col">
          <div className="process_text wow slideInLeft" data-wow-delay="900ms" data-wow-duration="0.8s" style={{
          visibility: 'visible',
          animationDelay: '700ms',
          animationName: 'slideInLeft'
        }}>
            <p className="sub-heading text-brown">Our Services</p>
            <h1 className="main_heading margin_heading heading_font_sm width text-brown">Lorem ipsum dol consectetur</h1>
            <p className="info info_width">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim veniam, quis nostrud elit, sed do eiusmod tempor incididunt ut.</p>
          </div>
        </Col>
      </Row>
    </section>;
};
export default HowItWorksDetail;