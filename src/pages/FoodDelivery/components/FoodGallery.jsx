import { Link } from "react-router-dom";
import item1 from "../assets/img/item1.png";
import item2 from "../assets/img/item2.png";
import item3 from "../assets/img/item3.png";
import item4 from "../assets/img/item4.png";
import item5 from "../assets/img/item5.png";
import item6 from "../assets/img/item6.png";
import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
const FoodGallery = () => {
  useEffect(() => {
    jQuery(function ($) {
      const size_li = $("#portfolio-area .portfolio-item").length;
      let x = 6;
      $('#portfolio-area .portfolio-item').hide();
      $('#portfolio-area .portfolio-item:lt(' + x + ')').show();
      $('#loadMore').click(e => {
        e.preventDefault();
        $('#loadMore i').removeClass('d-none');
        setTimeout(function () {
          $('#loadMore i').addClass('d-none');
          x = x + 3 <= size_li ? x + 3 : size_li;
          $('.portfolio-area .portfolio-item:lt(' + x + ')').show(800);
          if (size_li === x) {
            $('#loadMore').text('No more items');
            $('#loadMore').css({
              'disabled': 'disabled'
            });
            $('#loadMore').css({
              'opacity': '.7'
            });
            $('#loadMore').css({
              'cursor': 'not-allowed'
            });
          }
        }, 800);
      });
    });
  }, []);
  return <section className="gallery-sec padding-top padding-bottom bg-2" id="gallery-sec">
      <Container>
        <Row>
          <Col xs={12}>
            <Row className="no-gutters">
              <Col xs={12} lg={6} className="text-center text-lg-left">
                <div className="heading-area">
                  <span className="sub-heading">Basic info about online food.</span>
                  <h4 className="heading">delicious food is our aim.</h4>
                </div>
              </Col>
              <Col xs={12} lg={6} className="my-auto">
                <div className="mini-services">
                  <Row>
                    <Col xs={12} md={4}>
                      <div className="mini-service-card">
                        <i className="las la-brush" />
                        <h4 className="number">1052+</h4>
                        <p className="text">Online Orders</p>
                      </div>
                    </Col>
                    <Col xs={12} md={4}>
                      <div className="mini-service-card">
                        <i className="las la-pizza-slice" />
                        <h4 className="number">9800+</h4>
                        <p className="text">Satisfied Customers</p>
                      </div>
                    </Col>
                    <Col xs={12} md={4}>
                      <div className="mini-service-card">
                        <i className="las la-mug-hot" />
                        <h4 className="number">3785+</h4>
                        <p className="text">Cup of Teas</p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </Col>
          <Col xs={12}>
            <Row className="padding-top portfolio-area">
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item1} />
                      <div className="item-badge rounded-circle">25<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">Mega Restaurant</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item2} />
                      <div className="item-badge rounded-circle">50<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">The Fast Food</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item3} />
                      <div className="item-badge rounded-circle">45<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">Green Bakery</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item4} />
                      <div className="item-badge rounded-circle">25<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">Eat Frio</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item5} />
                      <div className="item-badge rounded-circle">50<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">Turkish Cousine</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
              <Col xs={12} md={6} lg={4} className="portfolio-item">
                <div className="portfolio-inner-content">
                  <Link to="/food-delivery/restaurant-detail">
                    <div className="item-img-holder position-relative">
                      <img src={item6} />
                      <div className="item-badge rounded-circle">45<span>mins</span></div>
                    </div>
                    <div className="item-detail-area">
                      <div className="d-flex justify-content-between">
                        <h4 className="item-name">Pizzario</h4>
                        <ul className="item-reviews">
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                          <li><i className="las la-star" /></li>
                        </ul>
                      </div>
                      <p className="text">Curabitur mollis bibendum luctus.. </p>
                    </div>
                  </Link>
                </div>
              </Col>
            </Row>
            <Row>
              <Col xs={12} lg={6} className="offset-lg-3">
                <Link to="/food-delivery/restaurant-listing" className="btn main-btn rounded-pill w-100">
                  Browse More Food Options
                </Link>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default FoodGallery;