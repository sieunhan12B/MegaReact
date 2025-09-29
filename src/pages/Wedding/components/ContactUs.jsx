import { Col, Row } from 'react-bootstrap';
import speakerBg from '../assets/img/speaker_bg1.jpg';
const ContactUs = () => {
  return <div className="contact-sec" id="contact-sec" style={{
    backgroundImage: `url("${speakerBg}")`
  }}>
      <Row className="no-gutters">
        <Col xs={12} className="location-details-contact">
          <Row className="no-gutters">
            <Col xs={12} md={4} className="loc-details">
              <div className="contact-box d-flex justify-content-center align-items-center">
                <div className="media">
                  <i className="las la-city" />
                  <div className="media-body">
                    <h5 className="mt-0">City</h5>
                    <p>New York City</p>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={12} md={4} className="loc-details">
              <div className="contact-box d-flex justify-content-center align-items-center">
                <div className="media">
                  <i className="las la-phone" />
                  <div className="media-body">
                    <h5 className="mt-0">Phone Number</h5>
                    <p>001 63165370895</p>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={12} md={4} className="loc-details">
              <div className="contact-box d-flex justify-content-center align-items-center">
                <div className="media">
                  <i className="las la-map-marker" />
                  <div className="media-body">
                    <h5 className="mt-0">Location</h5>
                    <p>123 Street,USA</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Col>
        <Col xs={12}>
          <div className="mapouter">
            <div className="gmap_canvas">
              <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.9674103770367!2d-111.89998968532109!3d33.31966746342612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE5JzEwLjgiTiAxMTHCsDUzJzUyLjEiVw!5e0!3m2!1sen!2s!4v1573716071790!5m2!1sen!2s" width={600} height={520} style={{
              border: 0
            }} allowFullScreen />
            </div>
          </div>
        </Col>
      </Row>
    </div>;
};
export default ContactUs;