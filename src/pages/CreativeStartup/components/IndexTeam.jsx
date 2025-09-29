import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import team1 from "../assets/img/team1.jpg";
import team2 from "../assets/img/team2.jpg";
import "@vendor/js/owl.carousel.min.js";
import { Col, Container, Row } from 'react-bootstrap';
const IndexTeam = () => {
  useEffect(() => {
    $('.team-carousel').owlCarousel({
      loop: true,
      smartSpeed: 500,
      responsiveClass: true,
      nav: false,
      dots: false,
      autoplay: true,
      margin: 30,
      autoplayHoverPause: true,
      autoplayTimeout: 3000,
      responsive: {
        0: {
          items: 1,
          margin: 30
        },
        480: {
          items: 1
        },
        992: {
          items: 2
        }
      }
    });
    const owl = $('.team-carousel');
    if (owl) {
      owl.owlCarousel();
    }
    $('#team-next').click(function () {
      owl.trigger('next.owl.carousel');
    });
    $('#team-prev').click(function () {
      owl.trigger('prev.owl.carousel', [300]);
    });
  }, []);
  return <section className="team-sec position-relative" id="team-sec">
      <div className="left-overlay" />
      <Container>
        <Row className="inner-team-sec padding-top padding-bottom">
          <Col xs={12} lg={4} className="text-center text-lg-left">
            <div className="team-detail wow fadeInLeft">
              <h4 className="heading">WE HAVE <span>AMAZING TEAM</span></h4>
              <p className="text">
                Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy.
              </p>
            </div>
          </Col>
          <Col xs={12} lg={8}>
            <div className="team-area wow fadeInRight">
              <Row className="no-gutters team-carousel owl-carousel owl-theme">
                <div className="item text-center">
                  <div className="team-box">
                    <div className="img-holder position-relative">
                      <img src={team1} />
                      <div className="overlay d-flex justify-content-center align-items-center">

                        <ul className="team-social">
                          <li><a className="facebook-text-hvr" href=""><i className="lab la-facebook-f" aria-hidden="true" /></a></li>
                          <li><a className="twitter-text-hvr" href=""><i className="lab la-twitter" aria-hidden="true" /></a></li>
                          <li><a className="instagram-text-hvr" href=""><i className="lab la-instagram" aria-hidden="true" /></a></li>
                          <li><a className="pinterest-text-hvr" href=""><i className="lab la-pinterest-p" aria-hidden="true" /></a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="team-info">
                      <h4 className="team-name">Eden Wooderburg</h4>
                      <p className="team-designation">Creative Head</p>
                    </div>
                  </div>
                </div>
                <div className="item text-center">
                  <div className="team-box">
                    <div className="img-holder position-relative">
                      <img src={team2} />
                      <div className="overlay d-flex justify-content-center align-items-center">

                        <ul className="team-social">
                          <li><a className="facebook-text-hvr" href=""><i className="lab la-facebook-f" aria-hidden="true" /></a></li>
                          <li><a className="twitter-text-hvr" href=""><i className="lab la-twitter" aria-hidden="true" /></a></li>
                          <li><a className="instagram-text-hvr" href=""><i className="lab la-instagram" aria-hidden="true" /></a></li>
                          <li><a className="pinterest-text-hvr" href=""><i className="lab la-pinterest-p" aria-hidden="true" /></a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="team-info">
                      <h4 className="team-name">Angelo Walking</h4>
                      <p className="team-designation">Design Lead</p>
                    </div>
                  </div>
                </div>
              </Row>
              <Link to="" className="team-nav team-prev" id="team-prev">
                <i className="fas fa-angle-left" />
              </Link>
              <Link to="" className="team-nav team-next" id="team-next">
                <i className="fas fa-angle-right" />
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default IndexTeam;