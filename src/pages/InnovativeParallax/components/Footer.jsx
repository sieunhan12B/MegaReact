import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <section className="bg-light text-center">
      <h2 className="d-none">hidden</h2>
      <Container>
        <Row>
          <Col md={12}>
            <div className="footer-social">
              <ul className="list-unstyled">
                <li><a className="wow fadeInUp" href=""><i className="fab fa-facebook-f" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInDown" href=""><i className="fab fa-twitter" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInUp" href=""><i className="fab fa-google-plus-g" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInDown" href=""><i className="fab fa-linkedin-in" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInUp" href=""><i className="fab fa-instagram" aria-hidden="true" /></a></li>
                <li><a className="wow fadeInDown" href=""><i className="fab fa-youtube" aria-hidden="true" /></a></li>
              </ul>
            </div>
            <p className="company-about fadeIn">© {new Date().getFullYear()} MegaOne. Made With Love By <a href="">Coderthemes</a></p>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Footer;