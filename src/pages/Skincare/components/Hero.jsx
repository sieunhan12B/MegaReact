import "@vendor/css/jquery.fancybox.min.css";
import "@vendor/js/jquery.fancybox.min.js";
import bannerImg from '../assets/img/banner-img.png';
import { Col, Container, Row } from "react-bootstrap";
const Hero = () => {
  return <section className="banner-section" id="home">
      <Container>
        <Row className="no-gutters">
          <Col lg={6} md={12} sm={12} className="caption wow fadeInLeft" data-wow-delay="1500ms">
            <h5 className="subheading">Proin gravida nibh vel velit.</h5>
            <h2 className="heading">Beauty &amp; Skin Care </h2>
            <p className="text">This is Photoshop's version  of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet.</p>
            <a data-fancybox className="media" href="https://www.youtube.com/watch?v=IMtNj2xWzOc">
              <i className="fas fa-play" />
              <div className=" media-body">Play Video</div>
            </a>
          </Col>
          <Col lg={6} md={12} sm={12} className="image wow fadeInRight" data-wow-delay="1500ms">
            <img src={bannerImg} alt="img" />
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Hero;