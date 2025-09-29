import { Col, Container, Row } from "react-bootstrap";
const AppointmentForm = () => {
  return <section className="padding">
      <Container>
        <Col md={8} sm={12} className="offset-md-2 text-center">
          <div className="heading-title heading_space wow fadeInUp" data-wow-delay="300ms">
            <span>Let’s Get Started</span>
            <h2 className="darkcolor">MAKE YOUR APPOINTMENT</h2>
          </div>
        </Col>
        <Row>
          <Col md={12}>
            <form id="contact-form-data">
              <Row>
                <Col md={12} sm={12}>
                  <div id="result" />
                </Col>
                <Col md={6} className="mb-3">
                  <input type="text" className=" form-control m-mb-20" name="userName" placeholder="Name" required />
                </Col>
                <Col md={6} className="mb-3">
                  <input type="text" className=" form-control m-mb-20" name="userEmail" placeholder="Email" required />
                </Col>
                <Col md={12}>
                  <textarea className="message form-control m-mb-20 pt-2" name="userMessage" placeholder="Message:" defaultValue={""} />
                </Col>
              </Row>
              <Row>
                <div className="col-md-12 text-center text-center">
                  <button type="button" className="mt-3 btn btn-rounded contact_btn btn-large btn-green fadeInDown-slide animated  text-uppercase">
                    Submit
                  </button>
                </div>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AppointmentForm;