import { Col, Container, Row } from 'react-bootstrap';
import splitBlogImg from '../assets/img/split-blog.jpg';
import { Link } from 'react-router-dom';
const OurBlogs = () => {
  return <section id="our-blog" className="half-section bglight">
      <Container fluid>
        <Row className="align-items-center">
          <Col md={6} sm={12} className="p-md-0 py-5 ">
            <div className="split-box text-center center-block equalheight container-padding bg-grey">
              <div className="heading-title">
                <span className="wow fadeIn" data-wow-delay="300ms">It's all about style</span>
                <h2 className="darkcolor bottom20 wow fadeIn" data-wow-delay="350ms">CHALLENGE YOUR LIMITS</h2>
                <p className="heading_space wow fadeIn" data-wow-delay="400ms">Keep away from people who try to belittle your ambitions. Small people always do that but the really great.
                  Friendly neighbour there that's where we meet Sesame street praese voluptatum. </p>
                <Link to="" className="btn btn-green btn-large btn-rounded wow fadeInUp" data-wow-delay="450ms">Read Full Story</Link>
              </div>
            </div>
          </Col>
          <Col md={6} sm={12} className="nopadding">
            <div className="image hover-effect"><img src={splitBlogImg} alt="our blog" className="equalheight" /></div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default OurBlogs;