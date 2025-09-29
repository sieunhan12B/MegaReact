import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <footer className="footer-alone">
      <Container>
        <Row className="align-items-center">
          <Col xs={12}>
            <div className="footer-social text-center">
              <ul className="list-unstyled">
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-facebook-f" /><span /></a></li>
                <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-twitter" /><span /></a></li>
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-google-plus-g" /><span /></a></li>
                <li><a className="wow fadeInDown" href=""><i aria-hidden="true" className="fab fa-linkedin-in" /><span /></a></li>
                <li><a className="wow fadeInUp" href=""><i aria-hidden="true" className="fab fa-instagram" /><span /></a></li>
              </ul>
            </div>
          </Col>
          <Col xs={12} className="text-center mt-3">
            <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="">Coderthemes</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>;
};
export default Footer;