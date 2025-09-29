import { Col, Row } from "react-bootstrap";
const Map = () => {
  return <div className="contact-sec" id="contact-sec">
      <Row className="no-gutters">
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
export default Map;