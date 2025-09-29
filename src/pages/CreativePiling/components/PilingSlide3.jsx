import { useEffect } from 'react';
import '@vendor/js/owl.carousel.min.js';
import '@vendor/css/owl.carousel.min.css';
import testimonialImg1 from '../assets/images/testimonial-img1.jpg';
import testimonialImg2 from '../assets/images/testimonial-img2.jpg';
import testimonialImg3 from '../assets/images/testimonial-img3.jpg';
import testimonialImg4 from '../assets/images/testimonial-img4.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide3 = () => {
  useEffect(() => {
    $("#testimonial-quote").owlCarousel({
      items: 1,
      autoplay: 2500,
      autoplayHoverPause: true,
      mouseDrag: false,
      loop: true,
      margin: 30,
      dots: true,
      dotsContainer: "#owl-thumbs",
      nav: false,
      animateIn: "fadeIn",
      animateOut: "fadeOut",
      responsive: {
        1280: {
          items: 1
        },
        600: {
          items: 1
        },
        320: {
          items: 1
        }
      }
    });
  }, []);
  return <section className="section bg-team" id="page3">
      <div className="bg-overlay bg-black opacity-4" />
      <Container className="h-100">
        <Row className="h-100">
          <Col md={6} className="my-auto">
            <div id="testimonial-quote" className="owl-carousel">
              <div className="item">
                <div className="testimonial-quote whitecolor">
                  <div className="team-img mb-4"><img src={testimonialImg1} alt="img" /></div>
                  <h1 className="font-weight-light mb-3 alt-font">Jessica Wilson</h1>
                  <div className="mb-3 testimonial-line wow fadeInleft" />
                  <div className="mb-1 mb-md-5"> <span>Lead Designer</span></div>
                  <div className="team-description mb-1 mb-md-5"><p className="m-0">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                    praesentium 1`  oluptatum deleniti atque corrupti
                    quos dolores et quas.</p></div>
                </div>
              </div>
              <div className="item">
                <div className="testimonial-quote whitecolor">
                  <div className="team-img mb-4"><img src={testimonialImg2} alt="img" /></div>
                  <h1 className="font-weight-light mb-3 alt-font">David Marlo</h1>
                  <div className="mb-3 testimonial-line wow fadeInleft" />
                  <div className="mb-5"> <span>Graphic Designer</span></div>
                  <div className="team-description mb-5"><p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                    praesentium voluptatum deleniti atque corrupti
                    quos dolores et quas.</p></div>
                </div>
              </div>
              <div className="item">
                <div className="testimonial-quote whitecolor">
                  <div className="team-img mb-4"><img src={testimonialImg3} alt="img" /></div>
                  <h1 className="font-weight-light mb-3 alt-font">Tena Walkin</h1>
                  <div className="mb-3 testimonial-line wow fadeInleft" />
                  <div className="mb-5"> <span>Stack Developer </span></div>
                  <div className="team-description mb-5"><p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                    praesentium voluptatum deleniti atque corrupti
                    quos dolores et quas.</p></div>
                </div>
              </div>
              <div className="item">
                <div className="testimonial-quote whitecolor">
                  <div className="team-img mb-4"><img src={testimonialImg4} alt="img" /></div>
                  <h1 className="font-weight-light mb-3 alt-font">Elizabeth Swann</h1>
                  <div className="mb-3 testimonial-line wow fadeInleft" />
                  <div className="mb-5"> <span>Node Designer</span></div>
                  <div className="team-description mb-5"><p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                    praesentium voluptatum deleniti atque corrupti
                    quos dolores et quas.</p></div>
                </div>
              </div>
            </div>
            <div id="owl-thumbs" className="owl-dots">
              <button className="owl-dot active link"><img src={testimonialImg1} alt="img" /></button>
              <button className="owl-dot link"><img src={testimonialImg2} alt="img" /></button>
              <button className="owl-dot link"><img src={testimonialImg3} alt="img" /></button>
              <button className="owl-dot link"><img src={testimonialImg4} alt="img" /></button>
            </div>
            <div className="team-item d-none" />
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide3;