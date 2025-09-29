import { useEffect } from 'react';
import portfolioImg1 from '../assets/images/portfolio-img-1.jpg';
import portfolioImg2 from '../assets/images/portfolio-img-2.jpg';
import portfolioImg3 from '../assets/images/portfolio-img-3.jpg';
import portfolioImg4 from '../assets/images/portfolio-img-4.jpg';
import portfolioImg5 from '../assets/images/portfolio-img-5.jpg';
import portfolioImg6 from '../assets/images/portfolio-img-6.jpg';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide4 = () => {
  const slider = () => {
    $(".team-classic.owl-team").owlCarousel({
      items: 3,
      margin: 30,
      dots: false,
      nav: false,
      loop: true,
      autoplay: false,
      smartSpeed: 500,
      navSpeed: true,
      autoplayHoverPause: true,
      responsiveClass: true,
      responsive: {
        992: {
          items: 3
        },
        600: {
          items: 2
        },
        320: {
          items: 1
        },
        280: {
          items: 1
        }
      }
    });
    // Custom Portfolio OWL
    $('.ini-customNextBtn').click(function () {
      const owl = $('.team-classic.owl-team');
      owl.owlCarousel();
      owl.trigger('next.owl.carousel');
    });
    $('.ini-customPrevBtn').click(function () {
      const owl = $('.team-classic.owl-team');
      owl.owlCarousel();
      owl.trigger('prev.owl.carousel', [300]);
    });
  };
  useEffect(() => {
    slider();
    $('[data-fancybox]').fancybox({
      protect: true,
      animationEffect: "fade",
      hash: null
    });
  }, []);
  return <section className="section slide4 portfolio-bg" id="portfolio">
      <Container>
        <Row className="pb-5 heading-row">
          <Col xs={12} md={7}>
            <h3 className="main-font text-uppercase"><span className="text-yellow d-block"> PORTFOLIO </span> <span> MY RECENT WORK </span></h3>
            <p className="py-1 alt-font">I believe in art and that is my passion throughout my life.</p>
          </Col>
          <Col xs={12} md={5} className="text-md-right pt-4 pt-md-0">
            <h2 className="m-0 text-yellow main-font">20</h2>
            <p className="alt-font">Portfolio Items</p>
          </Col>
        </Row>
        <Row>
          <Col sm={12}>
            <div className="team-classic owl-team owl-carousel text-center">
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg1} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg1} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Strategy Buildup</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">Corporate Website</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg2} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg2} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Business Planning</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">My Presentation</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg3} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg3} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Creative Ideas</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">Graphic Portfolio</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg4} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg4} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Strategy Buildup</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">Corporate Website</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg5} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg5} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Business Planning</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">My Presentation</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="team-data-img">
                  <a href={portfolioImg6} data-fancybox="images">
                    <div className="single-work">
                      <img src={portfolioImg6} alt="team" className="img-responsive" data-no-retina />
                      <div className="overlay-text center-block">
                        <div className="cases-image-inner">
                          <span className="cases-line top" />
                          <span className="cases-line top-right" />
                          <span className="cases-line bottom" />
                          <span className="cases-line bottom-left" />
                          <h6 className="text-white text-uppercase alt-font">Creative Ideas</h6>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="portfolio-content">
                    <h5 className="text-yellow main-font mb-2 text-uppercase">Graphic Portfolio</h5>
                    <p className="text-capitalize">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                  </div>
                </div>
              </div>
            </div>
            <a className="circle ini-customPrevBtn" id="team-circle-left">
              <i className="lni-chevron-left" />
            </a>
            <a className="circle ini-customNextBtn" id="team-circle-right">
              <i className="lni-chevron-right" />
            </a>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide4;