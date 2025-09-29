import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
const Blogs = () => {
  return <section className="blog py-0" id="blog">
      <Row className="align-items-center">
        <Col xs={12} sm={12} lg={6} className="wow fadeInLeft" data-wow-duration="1s" data-wow-delay=".8s">
          <div className="blog-context text-white">
            <span className="d-block alt-font font-weight-normal pb-2">Dec 14, 2020</span>
            <h2 className="main-font">Coffee Blogs</h2>
            <p>Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.  Lorem Ipsum has been the industry’s standard dummy.</p>
            <Link to="coffee/standalone" className="btn button btn-medium btn-rounded btn-transparent mb-5">Read Blog</Link>
          </div>
        </Col>
        <Col xs={12} sm={12} lg={6} className="blog-background wow fadeIn" data-wow-duration="1s" data-wow-delay=".5s" />
      </Row>
    </section>;
};
export default Blogs;