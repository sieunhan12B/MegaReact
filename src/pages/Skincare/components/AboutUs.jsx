import { Col, Container, Row } from 'react-bootstrap';
import servicesImg from '../assets/img/services.png';
const AboutUs = () => {
  return <section className="about-us">
      <Container>
        <Row className="no-gutters">
          <Col lg={4} md={12} sm={12}>
            <div className="media  left-col wow fadeInLeft" data-wow-delay="400ms">
              <i className="fas fa-hand-holding-heart mr-3" />
              <div className="media-body">
                <h5 className="mt-0">Face Beauty</h5>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices. .
              </div>
            </div>
            <div className="media left-col wow fadeInLeft" data-wow-delay="400ms">
              <i className="fas fa-hands mr-3" />
              <div className="media-body">
                <h5 className="mt-0">Skin Treatments</h5>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.
              </div>
            </div>
          </Col>
          <Col lg={4} md={12} sm={12} className="image wow fadeInDown" data-wow-delay="500ms">
            <img src={servicesImg} alt="img" />
          </Col>
          <Col lg={4} md={12} sm={12}>
            <div className="media  right-col wow fadeInRight" data-wow-delay="400ms">
              <i className="fas fa-seedling mr-3" />
              <div className="media-body">
                <h5 className="mt-0">Acne Treatment</h5>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.
              </div>
            </div>
            <div className="media right-col wow fadeInRight" data-wow-delay="400ms">
              <i className="fas fa-praying-hands mr-3" />
              <div className="media-body">
                <h5 className="mt-0">Face massage</h5>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim viverra ultrices.
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default AboutUs;