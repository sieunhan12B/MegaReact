import { Col, Container, Row } from "react-bootstrap";
const PilingSlide6 = () => {
  return <section id="page6" className="section bg-contact bg-dark position-relative">
      <div className="bg-overlay bg-black opacity-2" />
      <div className="bg-overlay bg-black2 opacity-9" />
      <Container className="full-screen center-block">
        <div className="contact-body">
          <Row>
            <div className="col-md-12">
              <div className="main-title wow fadeIn" data-wow-delay="300ms">
                <h5> Leave a message </h5>
                <div className="contact-line" />
                <h2> Need Assistance? </h2>
              </div>
            </div>
          </Row>
          <Row>
            <Col md={12} sm={12} className="contact-form-center wow fadeInUp" data-wow-delay="400ms">
              <Col sm={12} className="p-0" id="result" />
              <div className="company-contact-form">
                <form className="contact-form-outer contact-form" id="contact-form-data">
                  <Row>
                    <Col md={6} sm={6} className="md max-width">
                      <div className="contact-form-textfield pb-4">
                        <input type="text" placeholder="Name" className="form-control link" required id="name" name="userName" />
                      </div>
                    </Col>
                    <Col md={6} sm={6} className="max-width">
                      <div className="contact-form-textfield pb-4">
                        <input type="email" placeholder="Email" className="form-control link" required id="email" name="userEmail" />
                      </div>
                    </Col>
                    <Col md={6} sm={6} className="max-width">
                      <div className="contact-form-textfield pb-4">
                        <input type="tel" placeholder="Contact No" className="form-control link" id="phone" name="userPhone" />
                      </div>
                    </Col>
                    <Col md={6} sm={6} className="max-width">
                      <div className="contact-form-textfield pb-4">
                        <input type="text" placeholder="Subject" className="form-control link" id="subject" name="userSubject" />
                      </div>
                    </Col>
                    <Col lg={12}>
                      <div className="contact-form-textfield pb-4">
                        <textarea placeholder="Message" className="form-control message link" id="message" name="userMessage" defaultValue={""} />
                      </div>
                    </Col>
                    <Col lg={12} className="pt-xs-25px text-center">
                      <button type="submit" className="btn btn-blue btn-large btn-rounded text-uppercase contact_btn" id="submit_btn"><i className="fa fa-spinner fa-spin mr-2 d-none" aria-hidden="true" /><b className="font-weight-normal">SUBMIT REQUEST</b>
                      </button>
                    </Col>
                  </Row>
                </form>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>;
};
export default PilingSlide6;