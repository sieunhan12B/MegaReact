import { Col, Container, Row } from "react-bootstrap";
const ContactUs = () => {
  return <section className="contact-section" id="contact">
      <Container>
        <Row className="no-gutters">
          <Row lg={12} md={12} sm={12} className="text-center wow fadeInDown" data-wow-delay="300ms">
            <h5 className="subheading ">Lorem ipsum dolor sit amet</h5>
            <h2 className="heading">Let’s Get In Touch</h2>
          </Row>
        </Row>
        <form id="contact-form-data" className="contact-form wow fadeInUp" data-wow-delay="400ms">
          <Row>
            <Col xs={12} id="result" />
            <Col lg={5} md={12} sm={12}>
              <div className="form-group">
                <input className="form-control" type="text" id="quote_name" placeholder="Your Name" required name="userName" />
              </div>
              <div className="form-group">
                <input className="form-control" type="email" id="quote_email" placeholder="Email" required name="userEmail" />
              </div>
              <div className="form-group">
                <input className="form-control" type="text" id="quote_contact" name="userPhone" placeholder="Contact " required />
              </div>
            </Col>
            <Col lg={1} md={0} sm={0} />
            <Col lg={6} md={12} sm={12}>
              <div className="form-group">
                <textarea className="form-control" id="userMessage" name="userMessage" placeholder="Enquiry Details" defaultValue={""} /></div>
            </Col>
            <a className="btn button btn-rounded pink-btn btn-hvr-black contact_btn" href="">SUBMIT INFORMATION</a>
          </Row>
        </form>
      </Container>
    </section>;
};
export default ContactUs;