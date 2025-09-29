import { Col, Container, Row } from "react-bootstrap";
const ContactUsForm = () => {
  return <section id="booking" className="booking">
      <Container>
        <Row>
          <Col sm={12} lg={7} className="form-outer ml-auto mr-auto mt-5 text-left">
            <form className="contact-form" id="contact-form-data">
              <Row className="mt-4">
                <Col sm={12} id="result" />
                <Col lg={6}>
                  <div className="form-group">
                    <input className="form-control" type="text" placeholder="Name" required name="userName" />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="form-group">
                    <input className="form-control" type="email" placeholder="Email" required name="userEmail" />
                  </div>
                </Col>
                <Col lg={12}>
                  <div className="form-group">
                    <input className="form-control" type="number" placeholder="Phone no" required name="userPhone" />
                  </div>
                </Col>
                <Col lg={12}>
                  <div className="form-group">
                    <textarea className="form-control" placeholder="Enter Message Here" required name="userMessage" rows={6} defaultValue={""} />
                  </div>
                </Col>
                <button type="button" className="btn btn-large trans-btn white-btn ml-auto ml-lg-3 mr-auto mt-4 contact_btn">Apply Now</button>
              </Row>
            </form>
          </Col>
          <Col xs={12} lg={5}>
            <section className="contact-content contact-padding">
              <Container>
                <Row>
                  <div className="col-sm-12 mt-5 mt-md-5 mt-lg-0">
                    <div className="card box text-center">
                      <div className="feature-icon text-center">
                        <i className="las la-history bg-feature-icon" />
                      </div>
                      <div className="card-body">
                        <h2 className="card-title text-grey">Working Days</h2>
                        <p className="card-text mb-3">Monday to friday<br /> 8am to 7pm</p></div>
                    </div>
                  </div>
                  <div className="col-sm-12  pt-50 mt-sm-0 mt-md-0 mt-lg-0 mb-5 mb-md-3 mb-lg-0">
                    <div className="card box text-center">
                      <div className="feature-icon text-center">
                        <i className="las la-map-marked bg-feature-icon" />
                      </div>
                      <div className="card-body">
                        <h2 className="card-title text-grey">Where We Are</h2>
                        <p className="card-text mb-3">123 Street, New York<br />United States Of America.</p>
                      </div>
                    </div>
                  </div>
                </Row>
              </Container>
            </section>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ContactUsForm;