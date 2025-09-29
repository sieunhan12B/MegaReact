import { Col, Container, Row } from 'react-bootstrap';
import blogImg from '../assets/images/blog-img.png';
import { Link } from 'react-router-dom';
const BlogSection = () => {
  return <section className="blog-sec" id="blog">
      <Container>
        <Row className="padding-top padding-bottom">
          <Col lg={6}>
            <div className="blog-image">
              <img src={blogImg} alt="blog-image" />
            </div>
          </Col>
          <Col lg={6} className="d-flex justify-content-center">
            <div className="blog-area">
              <h2 className="blog-heading">interior designing</h2>
              <h3 className="blog-des">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry. Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry.</h3>
              <Link to="/interior-designer/standalone" className="btn green-and-black-btn rounded-pill">LEARN MORE</Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default BlogSection;