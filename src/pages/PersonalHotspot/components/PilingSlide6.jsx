import { Col, Container, Row } from "react-bootstrap";
const PilingSlide6 = () => {
  return <section className="section slide5 contact-bg" id="contact">
      <Container>
        <Row className="pb-5">
          <Col xs={12} md={7}>
            <h3 className="main-font text-uppercase"><span className="text-yellow d-block text-uppercase"> Contact Me </span> <span> Lets Get In Touch </span></h3>
            <p className="py-2 alt-font">I am available all the time for any project acording to my skills.</p>
          </Col>
          <Col xs={12} md={5} className="text-md-right pt-4 pt-md-0">
            <h2 className="m-0 text-yellow main-font font-weight-bold">MEGA.ONE</h2>
            <p className="alt-font">My Skype ID</p>
          </Col>
        </Row>
        <form className="contact-form" id="contact-form-data">
          <Row className="pt-3">
            <Col xs={12}>
              <Col sm={12} className="px-0" id="result" />
            </Col>
            <Col md={4}>
              <div className="form-group">
                <input className="form-control" type="text" placeholder="Name" required id="first_name" name="firstName" />
              </div>
              <div className="form-group">
                <input className="form-control" type="tel" placeholder="Contact No" id="phone" name="userPhone" />
              </div>
              <div className="form-group">
                <input className="form-control" type="email" placeholder="Email" required id="email" name="userEmail" />
              </div>
            </Col>
            <Col xs={12} md={6} className="offset-md-1 contact-form">
              <div className="form-group">
                <textarea className="form-control" placeholder="Type Your Message Here" id="message" name="userMessage" defaultValue={""} />
              </div>
            </Col>
            <Col xs={12} className="px-md-0">
              <div className="contact-btn pt-5 text-center text-lg-left">
                <button type="button" className="btn btn-medium btn-rounded btn-yellow text-capitalize contact_btn">Contact Now</button>
              </div>
            </Col>
          </Row>
        </form>
      </Container>
    </section>;
};
export default PilingSlide6;