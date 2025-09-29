import { Col, Container, Row } from "react-bootstrap";
const PricingCards = () => {
  return <section className="padding bg-pricing">
      <Container>
        <Row>
          <Col md={8} sm={12} className="offset-md-2 text-center">
            <div className="heading-title heading_space wow fadeInUp" data-wow-delay="300ms">
              <span>Let’s Get Started</span>
              <h2 className="darkcolor">Pricing packages</h2>
            </div>
          </Col>
          <Row>
            <Col md={4} className="mb-4 mb-md-0">
              <div className="bg-white pricing-item pointer startup text-center wow fadeIn">
                <h2 className="alt-font fontmedium darkcolor pt-5">Startup</h2>
                <p className="main-font font-xlight text-medium margin-10px-lr xs-margin-10px-lr text-medium-gray text-small">Click edit button to change this text, consectetur adipiscing elit.</p>
                <div className="price-tag clearfix">
                  <span className="price">
                    <span className="sign text-medium-gray">$</span>
                    <span className="currency darkcolor text-extra-large">19</span>
                    <span className="month text-medium-gray">/ MON</span>
                  </span>
                </div>
                <p className="main-font font-xlight text-small text-medium-gray mb-2">Full Access</p>
                <p className="main-font font-xlight text-small text-medium-gray mb-2">Unlimited Bandwidth</p>
                <p className="main-font font-xlight text-small text-medium-gray mb-2">Email Accounts</p>
                <p className="main-font font-xlight text-small text-medium-gray mb-2">4 Free Forks Every Months</p>
                <a href="#." className="btn btn-blackish alt-font font-weight-100 btn-rounded btn-medium mt-3 mb-5">Buy Now</a>
              </div>
            </Col>
            <Col md={4} className="mb-4 mb-md-0">
              <div className="bg-white pricing-item standard pointer text-center wow fadeIn">
                <h2 className="alt-font fontmedium darkcolor pt-5">Standard</h2>
                <p className="main-font font-xlight text-medium xs-margin-10px-lr margin-10px-lr text-medium-gray text-small">Click edit button to change this text, consectetur adipiscing elit.</p>
                <div className="price-tag clearfix">
                  <span className="price">
                    <span className="sign text-medium-gray">$</span>
                    <span className="currency defaultcolor text-extra-large">56</span>
                    <span className="month text-medium-gray">/ MON</span>
                  </span>
                </div>
                <p className="main-font font-xlight text-medium-gray text-small mb-2">Full Access</p>
                <p className="main-font font-xlight text-medium-gray text-small mb-2">Unlimited Bandwidth</p>
                <p className="main-font font-xlight text-medium-gray text-small mb-2">Email Accounts</p>
                <p className="main-font font-xlight text-medium-gray text-small mb-2">4 Free Forks Every Months</p>
                <a href="#." className="btn btn-green alt-font font-xlight btn-rounded btn-medium mt-3 mb-5">Buy Now</a>
              </div>
            </Col>
            <Col md={4}>
              <div className=" bg-white pricing-item premium pointer text-center fadeIn">
                <h2 className="alt-font font-weight-500 darkcolor pt-5">Premium</h2>
                <p className="main-font font-weight-100 text-medium xs-margin-10px-lr margin-10px-lr text-medium-gray text-small">Click edit button to change this text, consectetur adipiscing elit.</p>
                <div className="price-tag clearfix">
                  <span className="price">
                    <span className="sign text-medium-gray">$</span>
                    <span className="currency darkcolor text-extra-large">89</span>
                    <span className="month text-medium-gray">/ MON</span>
                  </span>
                </div>
                <p className="main-font font-weight-100 text-medium-gray text-small mb-2">Full Access</p>
                <p className="main-font font-weight-100 text-medium-gray text-small mb-2">Unlimited Bandwidth</p>
                <p className="main-font font-weight-100 text-medium-gray text-small mb-2">Email Accounts</p>
                <p className="main-font font-weight-100 text-medium-gray text-small mb-2">4 Free Forks Every Months</p>
                <a href="#." className="btn btn-blackish alt-font font-weight-100 btn-rounded btn-medium mt-3 mb-5">Buy Now</a>
              </div>
            </Col>
          </Row>
        </Row>
      </Container>
    </section>;
};
export default PricingCards;