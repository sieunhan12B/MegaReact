import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <footer id="site-footer" className="padding_half bg-dark">
      <Container>
        <Row>
          <Col md={12} sm={12} className="text-center">
            <ul className="social-icons bottom25 wow fadeInUp" data-wow-delay="300ms">
              <li><a href=""><i className="fab fa-facebook-f" /> </a> </li>
              <li><a href=""><i className="fab fa-twitter" /> </a> </li>
              <li><a href=""><i className="fab fa-google-plus-g" /> </a> </li>
              <li><a href=""><i className="fab fa-linkedin-in" /> </a> </li>
              <li><a href=""><i className="fab fa-instagram" /> </a> </li>
            </ul>
            <p className="copyrights wow fadeInUp" data-wow-delay="350ms"> © {new Date().getFullYear()} Gym. made with love by <a href="https://coderthemes.com/" target="_blank">Coderthemes</a> </p>
          </Col>
        </Row>
      </Container>
    </footer>;
};
export default Footer;