import { Col, Container, Row } from 'react-bootstrap';
import galleryBorder from '../assets/images/gallery-border.png';
const ContactUsForm = () => {
  return <section id="contact">
      <Container>
        <Row>
          <Col xs={12} md={7} className="pl-md-0 wow fadeInLeft order-2 order-md-1 padding-top" data-wow-duration="1s" data-wow-delay=".5s">
            <div className="mapouter">
              <div id="map" className="full-map bg-img-map">
                <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.9674103770367!2d-111.89998968532109!3d33.31966746342612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE5JzEwLjgiTiAxMTHCsDUzJzUyLjEiVw!5e0!3m2!1sen!2s!4v1573716071790!5m2!1sen!2s" width={552} height={650} style={{
                border: 0
              }} allowFullScreen />
              </div>
            </div>
          </Col>
          <Col xs={12} md={5} className="pr-md-0 wow fadeInRight order-1 order-md-2" data-wow-duration="1s" data-wow-delay=".5s">
            <div className="heading-area">
              <div className="mb-4"><img src={galleryBorder} alt="Border" /></div>
              <h2 className="title main-font text-main mb-2">Place your order</h2>
            </div>
            <form className="contact-form" id="contact-form-data">
              <div id="result" />
              <div className="form-group">
                <input className="form-control" type="text" placeholder="Your Name" required id="your_name" name="userName" />
              </div>
              <div className="form-group">
                <input className="form-control" type="email" placeholder="Email" required id="your_email" name="userEmail" />
              </div>
              <div className="form-group">
                <input className="form-control" type="text" placeholder="Contact" required id="your_contact" name="contact" />
              </div>
              <div className="form-group">
                <textarea className="form-control" placeholder="Coffee Details" id="message" name="userMessage" defaultValue={""} />
              </div>
              <a href="" id="submit_btn" className="contact_btn btn button btn-medium btn-rounded btn-grey w-100 d-block mt-5">Send Message</a>
            </form>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUsForm;