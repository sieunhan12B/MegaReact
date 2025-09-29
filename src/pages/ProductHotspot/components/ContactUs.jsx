import "@vendor/js/contact_us.js";
import { Col, Container, Row } from "react-bootstrap";
const ContactUs = () => {
  return <section className="section slide5 contact-sec" id="contact">
      <Container className="expand-container">
        <Row>
          <Col xs={12} lg={6} className="section4left wow" data-wow-delay=".8s">
            <h4 className="heading text-center text-md-left main-font">Questions?<span className="d-block main-color">Let's Get In Touch</span></h4>
            <div className="contact-details wow fadeInRight">
              <h4 className="heading main-font">Warehouse Location</h4>
              <p className="text alt-font">There are many variations of passages of Lorem Ipsum available, but the majority have suffered .</p>
              <ul>
                <li><i aria-hidden="true" className="fas fa-map-marker-alt" /> 123 Park Avenue, New York, United States </li>
                <li><i aria-hidden="true" className="fas fa-phone-volume" />
                  <span>+1 631 1234 5678</span>
                  <span>+1 631 1234 5678</span>
                </li>
                <li><i aria-hidden="true" className="fas fa-paper-plane" />email@website.com</li>
              </ul>
            </div>
            <div className="slider-social side-icons contact-social">
              <ul className="list-unstyled d-flex">
                <li><a className="social-icon" href=""><i className="fab fa-facebook-f" /></a></li>
                <li><a className="social-icon" href=""><i className="fab fa-twitter" /></a></li>
                <li><a className="social-icon" href=""><i className="fab fa-linkedin-in" /></a></li>
                <li><a className="social-icon" href=""><i className="fab fa-instagram" /></a></li>
              </ul>
            </div>
          </Col>
          <Col xs={12} lg={5} className="offset-lg-1 section4left wow text-center text-lg-left d-flex align-items-center" data-wow-delay=".8s">
            <form className="row contact-form wow fadeInLeft" id="contact-form-data">
              <Col xs={12} lg={12} id="result" />
              <Col xs={12} lg={12}>
                <input type="text" name="userName" placeholder="Name" className="form-control" />
                <input type="text" name="userPhone" placeholder="Contact No" className="form-control" />
                <input type="email" name="userEmail" placeholder="Email" className="form-control" />
                <textarea className="form-control" name="userMessage" rows={6} placeholder="Type Your Message Here" defaultValue={""} />
                <a href="" className="btn btn-medium btn-rounded btn-red rounded-pill w-100 contact_btn main-font">Submit Information</a>
              </Col>
            </form>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUs;