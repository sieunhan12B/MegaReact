import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import portfolioImg1 from '../assets/img/portfolio-img-1.jpg';
import portfolioImg2 from '../assets/img/portfolio-img-2.jpg';
import portfolioImg3 from '../assets/img/portfolio-img-3.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const Portfolio = () => {
  useEffect(() => {
    $('.portfolio-carousel').owlCarousel({
      loop: true,
      margin: 10,
      slideSpeed: 5000,
      slideTransition: 'linear',
      nav: false,
      dots: false,
      autoplay: false,
      autoplayTimeout: 8000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 1
        },
        1000: {
          items: 1
        }
      }
    });
    $('.portfolio-right-arr').click(function () {
      const owl = $('.portfolio-carousel');
      owl.owlCarousel();
      owl.trigger('next.owl.carousel');
    });
    $('.portfolio-left-arr').click(function () {
      const owl = $('.portfolio-carousel');
      owl.owlCarousel();
      owl.trigger('prev.owl.carousel');
    });
  }, []);
  return <section className="portfolio-sec padding-top-half padding-bottom-half" id="portfolio-sec">
      <Container fluid>
        <Row>
          <Col xs={12} lg={3}>
            <div className="heading-area long-area">
              <h4 className="heading wow slideInLeft">latest creative work</h4>
            </div>
          </Col>
          <Col xs={12} lg={9} className="position-relative">
            <div className="portfolio-carousel owl-carousel owl-theme wow slideInRight">
              <div className="item">
                <div className="image-holder">
                  <img src={portfolioImg1} alt="portfolio-img" />
                </div>
                <div className="work-detail row no-gutters">
                  <Col xs={12} md={6} lg={8} className="text-center text-md-left mb-3 mb-lg-0">
                    <h4 className="work-heading">Lorem Ispum</h4>
                    <p className="text">Lorem ipsum is simply dummy text of the printing</p>
                  </Col>
                  <Col xs={12} md={6} lg={4} className="d-flex align-items-center justify-content-center justify-content-md-end">
                    <Link to="/dark-agency/standalone" className="work-btn btn-main rounded-pill">Launch Website</Link>
                  </Col>
                </div>
              </div>
              <div className="item">
                <div className="image-holder">
                  <img src={portfolioImg2} alt="portfolio-img" />
                </div>
                <div className="work-detail row no-gutters">
                  <Col xs={12} md={6} lg={8} className="text-center text-md-left mb-3 mb-lg-0">
                    <h4 className="work-heading">Lorem Ispum</h4>
                    <p className="text">Lorem ipsum is simply dummy text of the printing</p>
                  </Col>
                  <Col xs={12} md={6} lg={4} className="d-flex align-items-center justify-content-center justify-content-md-end">
                    <Link to="/dark-agency/standalone" className="work-btn btn-main rounded-pill">Launch Website</Link>
                  </Col>
                </div>
              </div>
              <div className="item">
                <div className="image-holder">
                  <img src={portfolioImg3} alt="portfolio-img" />
                </div>
                <div className="work-detail row no-gutters">
                  <Col xs={12} md={6} lg={8} className="text-center text-md-left mb-3 mb-lg-0">
                    <h4 className="work-heading">Lorem Ispum</h4>
                    <p className="text">Lorem ipsum is simply dummy text of the printing</p>
                  </Col>
                  <Col xs={12} md={6} lg={4} className="d-flex align-items-center justify-content-center justify-content-md-end">
                    <Link to="/dark-agency/standalone" className="work-btn btn-main rounded-pill">Launch Website</Link>
                  </Col>
                </div>
              </div>
            </div>
            <div className="work-navigation">
              <a href="" className="portfolio-left-arr"><i className="lni lni-chevron-left" /></a>
              <a href="" className="portfolio-right-arr"><i className="lni lni-chevron-right" /></a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Portfolio;