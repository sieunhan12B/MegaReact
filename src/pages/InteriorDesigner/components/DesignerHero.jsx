import { Col, Container, Row } from "react-bootstrap";
const DesignerHero = () => {
  return <section className="banner-sec banner-image" id="banner">
      <Container>
        <Row>
          <Col lg={6} className="offset-lg-2 d-flex align-items-center justify-content-center">
            <div className="banner-area">
              <h2 className="banner-heading">Hello! I am <span className="d-block"> Interior <span className="text-green">designer.</span> </span></h2>
              <h4 className="banner-des">Lorem ipsum is simply dummy text of the printing and typesetting and lorem Ipsum has been the industry’s standard dummy.</h4>
              <a href="#about" className=" btn btn-large-1 scroll btn-rounded btn-trans-white btn-hvr-white">LEARN MORE</a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default DesignerHero;