import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <section className="text-center footer-sec">
      <Container>
        <Row>
          <Col md={12}>
            <div className="footer-social">
              <ul className="list-unstyled text-white">
                <li><a className="wow fadeInUp facebook-bg-hvr" href=""><i className="fab fa-facebook-f" /></a></li>
                <li><a className="wow fadeInDown twitter-bg-hvr" href=""><i className="fab fa-twitter" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInUp google-bg-hvr" href=""><i className="fab fa-google-plus-g" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInDown linkedin-bg-hvr" href=""><i className="fab fa-linkedin-in" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInUp instagram-bg-hvr" href=""><i className="fab fa-instagram" aria-hidden="true" /></a></li>
              </ul>
            </div>
            <p className="company-about text-white fadeIn theme-dark text-capitalize">© {new Date().getFullYear()} MegaOne. Made With Love By <a className="theme-dark" href="">Coderthemes</a></p>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Footer;