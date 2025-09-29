import { Col, Container, Row } from 'react-bootstrap';
import '../../assets/css/jquery.fancybox.css';
import '../../assets/css/jquery.fancybox.min.css';
import '../../assets/js/jquery.fancybox.js';
import '../../assets/js/jquery.fancybox.min.js';
const VideoParallax = () => {
  return <section id="video" className="video bg-video-img">
      <div className="overlay1">
        <Container>
          <Row>
            <Col xs={12} className="d-flex justify-content-center align-items-center">
              <div className="video-btn">
                <a data-fancybox href="https://vimeo.com/100899265"><i className="las la-play play-btn text-white" /></a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </section>;
};
export default VideoParallax;