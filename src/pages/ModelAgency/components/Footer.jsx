import { Col, Container, Row } from "react-bootstrap";
const Footer = () => {
  return <section id="footer" className="footer bg-dark-1">
      <Container>
        <Row>
          <Col xs={12} className="text-center">
            <ul className="footer_ul">
              <li className="footer_list"><i className="lab la-facebook-f" /></li>
              <li className="footer_list"><i className="lab la-twitter" /></li>
              <li className="footer_list"><i className="lab la-google-plus" /></li>
              <li className="footer_list"><i className="lab la-linkedin-in" /></li>
              <li className="footer_list"><i className="lab la-instagram" /></li>
              <li className="footer_list"><i className="las la-envelope" /></li>
            </ul>
            <p className="info footer_text text-white"><i className="far fa-copyright" />{new Date().getFullYear()} MegaOne. Made with love by Coderthemes</p>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Footer;