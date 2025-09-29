import { Col, Container, Row } from "react-bootstrap";
const ContactUs = () => {
  return <section className="contact-sec padding-top-half padding-bottom" id="contact-sec">
      <Container fluid>
        <Row>
          <Col xs={12} lg={3}>
            <div className="heading-area long-area">
              <h4 className="heading wow slideInLeft">let's get connected</h4>
            </div>
          </Col>
          <Col xs={12} lg={9} className="position-relative">
            <div className="contact-inner">
              <div className="contact-details wow fadeInUp">
                <ul>
                  <li><i className="far fa-paper-plane opacity-5" />email@website.com</li>
                  <li><i className="lni lni-phone opacity-7" />+1 631 1234 5678</li>
                  <li><i className="lni lni-map-marker opacity-7" />123 Park Avenue, New York</li>
                </ul>
              </div>
              <div className="contact-form-sec padding-top-half">
                <form className="row contact-form wow fadeInUp" id="contact-form-data">
                  <Col sm={12} id="result" />
                  <Col xs={12}>
                    <input type="text" name="userName" placeholder="Name" className="form-control" />
                    <input type="text" name="userSubject" placeholder="Contact No" className="form-control" />
                    <input type="email" name="userEmail" placeholder="Email" className="form-control" />
                    <textarea className="form-control" name="userMessage" rows={6} placeholder="Type Your Message Here" defaultValue={""} />
                  </Col>
                  <Col xs={12} className="mt-4">
                    <a href="" className="btn btn-sec-inverse rounded-pill w-100 contact_btn"><i className="fa fa-spinner fa-spin mr-2 d-none" aria-hidden="true" />Submit Information
                    </a>
                  </Col>
                </form>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUs;