import { Col, Container, Nav, NavItem, NavLink, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';
const RestaurantDetailDishes = () => {
  return <section className="detail-page-sec padding-top padding-bottom bg-2" id="detail-page-sec">
      <Container>
        <Row>
          <TabContainer defaultActiveKey="pills-home">
            <Col xs={12}>
              <Nav variant='pills' className="row" id="pills-tab" role="tablist">
                <NavItem className="col-6 col-lg-3 pr-1">
                  <NavLink id="pills-home-tab" data-toggle="pill" eventKey="pills-home" role="tab" aria-controls="pills-home" aria-selected="true">
                    <i className="lni lni-fresh-juice pill-icon" />
                    <span className="pill-name">Breakfast</span>
                  </NavLink>
                </NavItem>
                <NavItem className="col-6 col-lg-3 pl-1">
                  <NavLink id="pills-profile-tab" data-toggle="pill" eventKey="pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">
                    <i className="lni lni-chef-hat pill-icon" />
                    <span className="pill-name">Lunch</span>
                  </NavLink>
                </NavItem>
                <NavItem className="col-6 col-lg-3 pr-1">
                  <NavLink id="pills-contact-tab" data-toggle="pill" eventKey="pills-contact" role="tab" aria-controls="pills-contact" aria-selected="false">
                    <i className="lni lni-dinner pill-icon" />
                    <span className="pill-name">Dinner</span>
                  </NavLink>
                </NavItem>
                <NavItem className="col-6 col-lg-3 pl-1">
                  <NavLink id="pills-deal-tab" data-toggle="pill" eventKey="pills-deal" role="tab" aria-controls="pills-contact" aria-selected="false">
                    <i className="lni lni-gift pill-icon" />
                    <span className="pill-name">Deals</span>
                  </NavLink>
                </NavItem>
              </Nav>
              <TabContent className="tab-content" id="pills-tabContent">
                <TabPane className="fade" eventKey="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                  <Row>
                    <Col xs={12} md={6}>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Surmai Chilli</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$85</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Toasted Jam</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$35</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Prawns Butter Garlic</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$80</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Organic Fruit Salad</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$120</p>
                        </div>
                      </div>
                    </Col>
                    <Col xs={12} md={6} className="col-12 col-md-6">
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$30</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Sode Kadai</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$60</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Mutton Handi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$25</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Twisted Sticks</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Garlic Chilli Karahi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$50</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </TabPane>
                <TabPane className="fade" eventKey="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                  <Row>
                    <Col xs={12} md={6}>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$30</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Sode Kadai</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$60</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Mutton Handi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$25</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Twisted Sticks</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Garlic Chilli Karahi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$50</p>
                        </div>
                      </div>
                    </Col>
                    <Col xs={12} md={6}>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Surmai Chilli</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$85</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Toasted Jam</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$35</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Prawns Butter Garlic</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$80</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Organic Fruit Salad</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$120</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </TabPane>
                <TabPane className="fade" eventKey="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">
                  <Row>
                    <Col xs={12} md={6}>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Twisted Sticks</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$85</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Toasted Jam</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$35</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Prawns Butter Garlic</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$80</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Organic Fruit Salad</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$120</p>
                        </div>
                      </div>
                    </Col>
                    <Col xs={12} md={6}>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Malai Boti</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$30</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Sode Kadai</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$60</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Mutton Handi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$25</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Twisted Sticks</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Garlic Chilli Karahi</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$50</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </TabPane>
                <TabPane className="fade" eventKey="pills-deal" role="tabpanel" aria-labelledby="pills-deal-tab">
                  <Row>
                    <Col xs={12} md={6}>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Prawns Butter Garlic</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$80</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Plain Pancakes</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$70</p>
                        </div>
                      </div>
                      <div className="food-list ml-0">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Organic Fruit Salad</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$120</p>
                        </div>
                      </div>
                    </Col>
                    <Col xs={12} md={6}>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Malai Boti</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$30</p>
                        </div>
                      </div>
                      <div className="food-list">
                        <div className="list-overlay" />
                        <div className="rates d-flex justify-content-between">
                          <div className="info">
                            <h6 className="main-heading">Sode Kadai</h6>
                            <p className="text">Lorem ipsum dolor sit amet, consectetur elit.</p>
                          </div>
                          <p className="rate">$60</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </TabPane>
              </TabContent>
            </Col>
          </TabContainer>
        </Row>
      </Container>
    </section>;
};
export default RestaurantDetailDishes;