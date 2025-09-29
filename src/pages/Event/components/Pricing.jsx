import { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, ModalBody, Row } from 'react-bootstrap';
import ModalHeader from 'react-bootstrap/esm/ModalHeader';
const Pricing = () => {
  useEffect(() => {
    $('.pricing-sec .pricing-cards .pricing-card').on('mouseover', function () {
      $('.pricing-sec .p-card:nth-child(2) .pricing-card').removeClass('active');
    });
    $('.pricing-sec .pricing-cards .pricing-card').on('mouseleave', function () {
      $('.pricing-sec .p-card:nth-child(2) .pricing-card').addClass('active');
    });
  }, []);
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  return <>
      <div className="pricing-sec" id="pricing-sec">
        <Container>
          <Row className="pricing-heading-sec">
            <Col xs={12} className="text-center">
              <span className="sub-heading">Pricing Plans</span>
              <h4 className="large-heading">Get Your Ticket Now</h4>
              <span className="fly-line" />
            </Col>
          </Row>
          <Row className="pricing-cards">
            <Col xs={12} lg={4} className="p-card wow fadeInUp">
              <div className="pricing-card wow fadeInLeft zig-zag-top zig-zag-bottom">
                <h4 className="pricing-heading">Early Bird</h4>
                <Row className="no-gutters price-info">
                  <Col xs={12} md={4} className="price-tag">
                    <span className="p-icon"><i className="las la-dollar-sign" /></span>
                    <span className="p-price">20</span>
                    <span className="p-since">Month</span>
                  </Col>
                  <Col xs={12} md={8} className="price-text">
                    <p className="small-text">
                      It has survived not only five centuries, but also the leap into electronic.
                    </p>
                  </Col>
                </Row>
                <ul className="feature-list">
                  <li><i className="fas fa-check mr-3" />Front Seats</li>
                  <li><i className="fas fa-check mr-3" />Free Entrance</li>
                  <li><i className="fas fa-check mr-3" />Free Checkout</li>
                  <li><i className="fas fa-check mr-3" />1x Speech Listening</li>
                </ul>
                <button className="btn red-btn rounded-pill w-100" onClick={toggleModal}>BUY TICKET</button>
              </div>
            </Col>
            <Col xs={12} lg={4} className="p-card wow fadeInUp">
              <div className="pricing-card active wow fadeInUp zig-zag-top zig-zag-bottom">
                <h4 className="pricing-heading">Regular</h4>
                <Row className="no-gutters price-info">
                  <Col xs={12} md={4} className="price-tag">
                    <span className="p-icon"><i className="las la-dollar-sign" /></span>
                    <span className="p-price">35</span>
                    <span className="p-since">Month</span>
                  </Col>
                  <Col xs={12} md={8} className="price-text">
                    <p className="small-text">
                      It has survived not only five centuries, but also the leap into electronic.
                    </p>
                  </Col>
                </Row>
                <ul className="feature-list">
                  <li><i className="fas fa-check mr-3" />Front Seats</li>
                  <li><i className="fas fa-check mr-3" />Free Entrance</li>
                  <li><i className="fas fa-check mr-3" />Free Snacks</li>
                  <li><i className="fas fa-check mr-3" />Free Checkout</li>
                  <li><i className="fas fa-check mr-3" />5x Speech Listening</li>
                </ul>
                <button className="btn red-btn rounded-pill w-100" onClick={toggleModal}>BUY TICKET</button>
              </div>
            </Col>
            <Col xs={12} lg={4} className="p-card wow fadeInUp">
              <div className="pricing-card wow fadeInRight zig-zag-top zig-zag-bottom">
                <h4 className="pricing-heading">VIP</h4>
                <Row className="no-gutters price-info">
                  <Col xs={12} md={4} className="price-tag">
                    <span className="p-icon"><i className="las la-dollar-sign" /></span>
                    <span className="p-price">58</span>
                    <span className="p-since">Month</span>
                  </Col>
                  <Col xs={12} md={8} className="price-text">
                    <p className="small-text">
                      It has survived not only five centuries, but also the leap into electronic.
                    </p>
                  </Col>
                </Row>
                <ul className="feature-list">
                  <li><i className="fas fa-check mr-3" />Front Seats</li>
                  <li><i className="fas fa-check mr-3" />Free Entrance</li>
                  <li><i className="fas fa-check mr-3" />Free Snacks</li>
                  <li><i className="fas fa-check mr-3" />8x Speech Listening</li>
                </ul>
                <button className="btn red-btn rounded-pill w-100" onClick={toggleModal}>BUY TICKET</button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Modal show={isOpen} onHide={toggleModal} centered size='lg' className="fade" id="exampleModal" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <ModalHeader>
          <h5 className="modal-title" id="exampleModalLabel">Ticket Registeration</h5>
          <button type="button" className="close" onClick={toggleModal}>
            <span aria-hidden="true">×</span>
          </button>
        </ModalHeader>
        <ModalBody className="contact-sec">
          <div className="contact-box">
            <div className="c-box">
              <form className="contact-form">
                <Row className="my-form">
                  <div className="display-error"><span id="error" /></div>
                  <Col xs={12} md={6}>
                    <input type="text" className="form-control" id="candidate_fname" name="candidate_fname" placeholder="Full Name" />
                  </Col>
                  <Col xs={12} md={6}>
                    <input type="text" className="form-control" id="candidate_email" name="candidate_email" placeholder="Email" />
                  </Col>
                  <Col xs={12} md={6}>
                    <input type="email" className="form-control" id="user_no" name="user_no" placeholder="Contact No" />
                  </Col>
                  <Col xs={12} md={6}>
                    <select className="form-control" id="ticket_price" name="ticket_price">
                      <option className="form-control">Select Ticket Price</option>
                      <option className="form-control" value="Early Bird - $20"> Early Bird - $20 </option>
                      <option className="form-control" value="Regular - $35"> Regular - $35 </option>
                      <option className="form-control" value="Vip - $58"> Vip - $58 </option>
                    </select>
                  </Col>
                  <Col xs={12}>
                    <input type="email" className="form-control" id="user_credit" name="user_credit" placeholder="Credit Card No" />
                  </Col>
                  <Col xs={12}>
                    <textarea className="form-control" id="user_message" name="user_message" placeholder="Message" rows={7} defaultValue={"Do You Have Any Question?"} />
                  </Col>
                  <Col xs={12}>
                    <Button className="btn anim-btn rounded-pill user-contact" type="submit">Register Now
                      <span /><span /><span /><span />
                    </Button>
                  </Col>
                </Row>
              </form>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>;
};
export default Pricing;