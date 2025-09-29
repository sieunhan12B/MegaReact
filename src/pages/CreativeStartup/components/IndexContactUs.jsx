import { Col, Container, Row } from 'react-bootstrap';
import contactBg from '../assets/img/contact-background.png';
const IndexContactUs = () => {
  return <section className="contact-sec padding-top padding-bottom" id="contact-sec">
        <Container>
          <Row>
            <Col xs={12} lg={7}>
              <h4 className="heading text-center text-lg-left">GET IN TOUCH</h4>
              <form className="row contact-form wow fadeInLeft" id="contact-form-data">
                <Col sm={12} id="result" />
                <Col xs={12} md={5}>
                  <input type="text" name="userName" placeholder="Your Name" className="form-control" />
                  <input type="email" name="userEmail" placeholder="Email Address *" className="form-control" />
                  <input type="text" name="userSubject" placeholder="Subject" className="form-control" />
                </Col>
                <Col xs={12} md={7}>
                  <textarea className="form-control" name="userMessage" placeholder="Your Message" rows={6} defaultValue={""} />
                </Col>
                <Col xs={12}>
                  <a href="" className="btn purple-btn rounded-pill w-100 contact_btn"><i className="fa fa-spinner fa-spin mr-2 d-none" aria-hidden="true" />Send Message
                    <span /><span /><span /><span /><span />
                  </a>
                </Col>
              </form>
            </Col>
            <Col xs={12} lg={5} className="text-center text-lg-left position-relative">
              <div className="contact-details wow fadeInRight">
                <h4 className="heading">OUR LOCATION</h4>
                <p className="text">
                  There are many variations of passages of Lorem Ipsum available, but the majority have suffered .
                </p>
                <ul>
                  <li><i className="las la-map-marker addr" />123 Park Avenue, New York, United States </li>
                  <li><i className="las la-phone-volume phone" />
                    <span>+1 631 1234 5678</span>
                    <span>+1 631 1234 5678</span>
                  </li>
                  <li><i className="las la-paper-plane email" />email@website.com</li>
                </ul>
              </div>
              <img src={contactBg} className="contact-background" alt="contact" />
            </Col>
          </Row>
        </Container>
      </section>;
};
export default IndexContactUs;