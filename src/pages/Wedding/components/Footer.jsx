import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <footer className="footer-sec" id="footer-sec">
      <Container>
        <Row>
          <Col xs={12} className="d-flex justify-content-center">
            <div className="footer-icons d-flex">
              <a href="" className="wow fadeInUp"><i className="lab la-facebook-f" /> </a>
              <a href="" className="wow fadeInDown"><i className="lab la-twitter" /> </a>
              <a href="" className="wow fadeInUp"><i className="lab la-google" /> </a>
              <a href="" className="wow fadeInDown"><i className="lab la-linkedin-in" /> </a>
              <a href="" className="wow fadeInUp"><i className="lab la-instagram" /> </a>
              <a href="" className="wow fadeInDown"><i className="las la-envelope" /> </a>
            </div>
          </Col>
          <Col xs={12} className="text-center mt-3">
            <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="" style={{
              textDecoration: 'none',
              color: '#000000'
            }}>Coderthemes</a></p>
          </Col>
        </Row>
      </Container>
    </footer>;
};
export default Footer;