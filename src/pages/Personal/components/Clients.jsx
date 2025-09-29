import { useEffect } from 'react';
import avatar1 from '../assets/img/avatar-1.png';
import avatar2 from '../assets/img/avatar-2.png';
import avatar3 from '../assets/img/avatar-3.png';
import client1 from '../assets/img/client-1.png';
import client2 from '../assets/img/client-2.png';
import client3 from '../assets/img/client-3.png';
import client4 from '../assets/img/client-4.png';
import '@vendor/css/owl.carousel.min.css';
import '@vendor/js/owl.carousel.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Clients = () => {
  useEffect(() => {
    $("#owl-client").owlCarousel({
      items: 1,
      margin: 10,
      loop: true,
      dots: false,
      nav: true,
      navContainer: "#client-nav",
      responsive: {
        991: {
          items: 2
        },
        600: {
          items: 1
        },
        320: {
          items: 1
        }
      }
    });
    $('.partners-slider').owlCarousel({
      items: 5,
      autoplay: 1500,
      smartSpeed: 1500,
      autoplayHoverPause: true,
      slideBy: 1,
      loop: true,
      margin: 30,
      dots: false,
      nav: false,
      responsive: {
        1200: {
          items: 5
        },
        768: {
          items: 3
        },
        480: {
          items: 2
        },
        320: {
          items: 1
        }
      }
    });
  }, []);
  return <section id="clients" className="pt-page-5 vh-100 align-items-center d-flex" data-id="clients">
      <Container>
        <Row className="d-flex align-content-lg-center min-height-100vh">
          <Col lg={4} className="pr-lg-5 p-0">
            <div className="heading-area">
              <h6 className="sub-title main-color">What Client Says About us</h6>
              <h2 className="title">Our Clients &amp; Reviews</h2>
              <p className="paragraph">There are many variations of passages of Lorem Ipsum available, but the majority.</p>
            </div>
            <div id="client-nav" />
          </Col>
          <Col lg={8}>
            <div id="owl-client" className="owl-carousel owl-theme">
              <div className="client-box">
                <i className="lni-quotation q-icon" />
                <p>There are many variations of passages of Lorem Ipsum availa  ble, but the majority There are many variations of passages of Lorem Ipsum availa  ble.</p>
                <div className="client-img">
                  <img src={avatar1} alt="client" />
                </div>
                <h5 className="client-name mb-0">Harley Klien</h5>
                <span className="client-designation">CEO, Abacus Inc</span>
              </div>
              <div className="client-box">
                <i className="lni-quotation q-icon" />
                <p>There are many variations of passages of Lorem Ipsum availa  ble, but the majority There are many variations of passages of Lorem Ipsum availa  ble.</p>
                <div className="client-img">
                  <img src={avatar2} alt="client" />
                </div>
                <h5 className="client-name mb-0">David Jhon</h5>
                <span className="client-designation">Marketing Lead</span>
              </div>
              <div className="client-box">
                <i className="lni-quotation q-icon" />
                <p>There are many variations of passages of Lorem Ipsum availa  ble, but the majority There are many variations of passages of Lorem Ipsum availa  ble.</p>
                <div className="client-img">
                  <img src={avatar3} alt="client" />
                </div>
                <h5 className="client-name mb-0">Jhon Walkin</h5>
                <span className="client-designation">General Manager</span>
              </div>
            </div>
          </Col>
          <div className="owl-carousel partners-slider">
            <div className="logo-item"> <img alt="client-logo" src={client1} /></div>
            <div className="logo-item"> <img alt="client-logo" src={client2} /></div>
            <div className="logo-item"> <img alt="client-logo" src={client3} /></div>
            <div className="logo-item"> <img alt="client-logo" src={client4} /></div>
          </div>
        </Row>
      </Container>
    </section>;
};
export default Clients;