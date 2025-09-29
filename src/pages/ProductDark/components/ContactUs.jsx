import { Col, Container, Row } from 'react-bootstrap';
import contactProductImg from '../assets/img/contact-product.png';
const ContactUs = () => {
  return <section className="section contact-sec" id="contact">
      <Container className="expand-container">
        <Row>
          <Col xs={12} lg={6} className="px-lg-0 section6left wow slideInLeft" data-wow-delay=".5s">
            <div className="heading-area">
              <span className="sub-heading d-block">Pre-book Your Watch</span>
              <h2 className="heading text-center text-md-left">Buy Our Product</h2>
            </div>
            <form className="row contact-form" id="contact-form-data">
              <Col xs={12} className="p-0" id="result" />
              <input type="text" name="userName" placeholder="Name" className="form-control" />
              <input type="text" name="userPhone" placeholder="Contact No" className="form-control" />
              <input type="email" name="userEmail" placeholder="Email" className="form-control" />
              <textarea className="form-control" name="userMessage" rows={6} placeholder="Type Your Message Here" defaultValue={""} />
              <a href="" className="btn btn-medium btn-rounded btn-orange rounded-pill w-100 contact_btn main-font">Submit Booking Information</a>
            </form>
          </Col>
          <Col xs={12} lg={6} className="text-center img-center wow fadeIn" data-wow-delay="1s">
            <div className="contact-img">
              <img src={contactProductImg} alt="Image" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUs;