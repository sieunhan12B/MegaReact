import { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
const ContactUs = () => {
  useEffect(() => {
    $('.contact-page-section').hide();
  }, []);
  return <div className="contact-page-section">
      <section className="section contact-bg contact-section position-relative" id="contact">
        <div className="overlay-background" />
        <Container>
          <Row className="pb-5">
            <Col xs={12} md={7} className="contact-left-side">
              <h3><span className="d-block"> Contact Me </span> <span> Lets Get In Touch </span></h3>
              <p className="py-2 alt-font">I am available all the time for any project acording to my skills.</p>
            </Col>
          </Row>
          <Row className="pt-3">
            <Col xs={12}>
              <Col sm={12} id="result" />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <form className="contact-form" id="contact-form-data">
                <div className="form-group">
                  <input className="form-control" type="text" placeholder="Name" required id="userName" name="userName" />
                </div>
                <div className="form-group">
                  <input className="form-control" type="tel" placeholder="Contact No" id="phone" name="userPhone" />
                </div>
                <div className="form-group">
                  <input className="form-control" type="email" placeholder="Email" required id="email" name="userEmail" />
                </div>
                <div className="form-group">
                  <textarea className="form-control" placeholder="Type Your Message Here" id="message" name="userMessage" defaultValue={""} />
                </div>
                <div className="col-12 form-group">
                  <div className="contact-btn pt-5 text-center text-lg-left">
                    <button type="button" className="btn black-btn contact_btn">Contact Now</button>
                  </div>
                </div>
              </form>
            </Col>
            <Col xs={12} md={6}>
              <div className="mapouter">
                <div className="gmap_canvas">
                  <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.9674103770367!2d-111.89998968532109!3d33.31966746342612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE5JzEwLjgiTiAxMTHCsDUzJzUyLjEiVw!5e0!3m2!1sen!2s!4v1573716071790!5m2!1sen!2s" width={600} height={520} style={{
                  border: 0
                }} allowFullScreen />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <footer className="footer-style-1">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="footer-social text-lg-left">
                <ul className="list-unstyled">
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-facebook-f" /></a></li>
                  <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-twitter" /></a></li>
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-google-plus-g" /></a></li>
                  <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-linkedin-in" /></a></li>
                  <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-instagram" /></a></li>
                </ul>
              </div>
            </Col>
            <Col lg={6} className="text-lg-right">
              <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="">Coderthemes</a>
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>;
};
export default ContactUs;