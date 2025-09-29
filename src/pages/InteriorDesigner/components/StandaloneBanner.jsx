import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
const StandaloneBanner = () => {
  return <section className="page-title bg-standalone">
      <div className="standalone-overlay" />
      <Container>
        <Row>
          <Col xs={12}>
            <div className="standalone-heading">
              <h2 className="hide-cursor">StandAlone Page</h2>
              <ul className="page-breadcrumb link">
                <li><Link to="/interior-designer#banner"><span className="icon fas fa-home" />Home</Link></li>
                <li><i className="las la-angle-double-right pr-1" /><span className="d-inline">StandAlone </span></li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default StandaloneBanner;