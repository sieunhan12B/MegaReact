import { useEffect } from 'react';
import item1 from "../assets/img/item1.png";
import item2 from "../assets/img/item2.png";
import item3 from "../assets/img/item3.png";
import item4 from "../assets/img/item4.png";
import item5 from "../assets/img/item5.png";
import item6 from "../assets/img/item6.png";
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const RestaurantGallery = () => {
  useEffect(() => {
    const sizeLi = $("#portfolio-area .portfolio-item").length;
    let x = 6;
    $('#portfolio-area .portfolio-item').hide();
    $('#portfolio-area .portfolio-item:lt(' + x + ')').show();
    $('#loadMore').click(e => {
      e.preventDefault();
      $('#loadMore i').removeClass('d-none');
      setTimeout(function () {
        $('#loadMore i').addClass('d-none');
        x = x + 3 <= sizeLi ? x + 3 : sizeLi;
        $('.portfolio-area .portfolio-item:lt(' + x + ')').show(800);
        if (sizeLi === x) {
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
  }, []);
  return <section className="gallery-sec padding-top-half padding-bottom bg-2" id="gallery-sec">
      <Container>
        <Row>
          <Col xs={12}>
            <Row className="portfolio-area" id="portfolio-area">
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
              <div className="col-12 col-lg-6 offset-lg-3">
                <a href="" id="loadMore" className="btn main-btn rounded-pill w-100">
                  <i className="fa fa-spinner fa-spin mr-2 d-none" aria-hidden="true" />LOAD MORE FOOD OPTIONS
                </a>
              </div>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default RestaurantGallery;