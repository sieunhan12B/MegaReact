import { Col, Container, Row } from 'react-bootstrap';
import girlImg from '../assets/img/girl.png';
const Hero = () => {
  return <section id="home" className="pt-page-1 vh-100 align-items-center d-flex" data-id="home">
      <Container className="slider-container">
        <Row className="align-items-lg-center">
          <Col lg={7} className="order-lg-2">
            <div className="slider-image">
              <img src={girlImg} alt="girl" />
            </div>
          </Col>
          <Col lg={5} className="wow fadeInRight">
            <div className="heading-box">
              <h2>Walker<span className="main-color">son</span> Hardin</h2>
              <p>There are many variations of passages of Lorem Ipsum is at the available,
                but the majority have <span className="main-color">suffered</span> alteration some form,
                by injected humour randomised words at the available.</p>
              <a href="" data-text="Read More" className="btn btn-link">Read More</a>
            </div>
          </Col>
        </Row>
        <span className="shape-square" />
        <span className="shape-triangle" />
        <span className="shape-plus" />
        <span className="shape-circle" />
      </Container>
    </section>;
};
export default Hero;