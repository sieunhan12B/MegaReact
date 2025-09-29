import { Col, Container, Row } from "react-bootstrap";
const ContactUs = () => {
  return <section className="contact-sec bg-contact" id="contact">
      <Container>
        <Row className="padding-top padding-bottom">
          <Col xs={12} md={12} lg={5} className="wow slideInLeft" data-wow-delay=".5s">
            <div className="contact-area">
              <h4 className="contact-heading">hire me! <span className="d-block"> as <span className="text-green">interior</span> designer</span></h4>
            </div>
            <div className="contact-details">
              <ul>
                <li><i aria-hidden="true" className="las la-paper-plane" />email@website.com</li>
                <li><i aria-hidden="true" className="las la-phone" /><span>+1 631 1234 5678</span></li>
                <li><i aria-hidden="true" className="las la-map-marker" /> 123 Park Avenue, New York</li>
              </ul>
            </div>
          </Col>
          <Col xs={12} md={12} lg={7} className="wow slideInRight" data-wow-delay=".5s">
            <form className="row contact-form row-padding" id="contact-form-data">
              <Col xs={12} lg={10} id="result" />
              <Col xs={12} lg={10}>
                <input type="text" name="userName" placeholder="Name" className="form-control" />
                <input type="text" name="userPhone" placeholder="Contact No" className="form-control" />
                <input type="email" name="userEmail" placeholder="Email" className="form-control" />
                <textarea className="form-control" name="userMessage" rows={6} placeholder="Type Your Message Here" defaultValue={""} />
                <a href="" className="btn btn-medium btn-rounded btn-trans rounded-pill w-100 contact_btn main-font">Submit Information</a>
              </Col>
            </form>
          </Col>
        </Row>
        <Row className="padding-top">
          <Col lg={6}>
            <div className="footer-social">
              <ul className="list-unstyled">
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-facebook-f" /></a></li>
                <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-twitter" /></a></li>
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-google-plus-g" /></a></li>
                <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-linkedin-in" /></a></li>
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-instagram" /></a></li>
                <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-pinterest-p" /></a></li>
              </ul>
            </div>
          </Col>
          <Col lg={6}>
            <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="">Coderthemes</a>
            </p>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUs;