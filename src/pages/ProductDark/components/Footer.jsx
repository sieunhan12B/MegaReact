import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <footer className="footer py-5">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} lg={3} className="px-0">
            <a><i aria-hidden="true" className="las la-paper-plane" />email@website.com</a>
          </Col>
          <Col xs={12} md={6} lg={3} className="px-0">
            <a><i aria-hidden="true" className="las la-phone" />+1 631 1234 5678</a>
          </Col>
          <Col xs={12} md={6} lg={3} className="px-0">
            <a><i aria-hidden="true" className="las la-map-marker" /> 123 Park Avenue, New York</a>
          </Col>
          <Col xs={12} md={6} lg={3} className="px-0 d-flex align-items-center justify-content-center">
            <a className="footer-copy">© {new Date().getFullYear()} MegaOne, All rights reserved.</a>
          </Col>
        </Row>
      </Container>
    </footer>;
};
export default Footer;