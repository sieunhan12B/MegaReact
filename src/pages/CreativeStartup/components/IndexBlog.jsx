import { Col, Container, Row } from 'react-bootstrap';
import blog1 from '../assets/img/blog1.png';
import { Link } from 'react-router-dom';
const IndexBlog = () => {
  return <section className="blog-sec" id="blog-sec">
      <div className="left-overlay" />
      <Container className="position-relative">
        <div className="blog-inner-overlay" />
        <Row className="blog-area">
          <Col xs={12} lg={5} className="d-flex align-items-center text-center text-lg-left">
            <div className="blog-detail wow fadeInLeft">
              <h4 className="heading">LATEST <span>DESIGN BLOGS</span></h4>
              <p className="text">
                Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.
              </p>
              <Link className="btn anim-btn rounded-pill" to="/creative-startup/standard-blog">LEARN MORE
                <span /><span /><span /><span />
              </Link>
            </div>
          </Col>
          <Col xs={12} lg={6} className="offset-lg-1">
            <div className="blog-img wow fadeInRight">
              <img src={blog1} alt="blog-img" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default IndexBlog;