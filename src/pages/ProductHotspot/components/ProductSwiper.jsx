import { useEffect } from 'react';
import productImg1 from '../assets/images/product-img1.jpg';
import productImg2 from '../assets/images/product-img2.jpg';
import productImg3 from '../assets/images/product-img3.jpg';
import productImg4 from '../assets/images/product-img4.jpg';
import productImg5 from '../assets/images/product-img5.jpg';
import productImg6 from '../assets/images/product-img6.jpg';
import "@vendor/css/owl.carousel.min.css";
import { Col, Container, Row } from 'react-bootstrap';
const ProductSwiper = () => {
  function morphicWindow(x) {
    openModal(x);
  }
  function openModal(x) {
    setTimeout(function () {
      $('#' + x).addClass("modal-view").fadeIn(800);
    }, 50);
    setTimeout(function () {
      $('body').addClass('show-modal').fadeIn(800);
    }, 50);
  }
  function owlCarousel() {
    $(".owl-products").owlCarousel({
      items: 5,
      dots: false,
      nav: false,
      loop: true,
      center: true,
      autoplay: true,
      autoplayHoverPause: true,
      slideSpeed: 3000,
      paginationSpeed: 5000,
      smartSpeed: 1000,
      responsive: {
        992: {
          items: 3
        },
        600: {
          items: 3
        },
        320: {
          items: 1
        },
        280: {
          items: 1
        }
      }
    });
    const owl = $('.owl-products');
    owl.owlCarousel();
    $('#team-circle-left').click(function () {
      owl.trigger('prev.owl.carousel');
    });
    $('#team-circle-right').click(function () {
      owl.trigger('next.owl.carousel');
    });
  }
  useEffect(() => {
    owlCarousel();
  }, []);
  return <section className="section slide2 all-products" id="all-products">
      <Container className="expand-container position-relative">
        <Row className="align-items-center mb-3 mb-md-5 section-heading">
          <Col xs={12} md={6} className="section2left wow" data-wow-delay=".8s">
            <h2 className="main-font">Premium <span className="d-block main-color">Shoe Collection</span></h2>
          </Col>
          <Col xs={12} md={6} className="section2right wow" data-wow-delay=".8s">
            <div className="row my-4 my-md-0">

              <Col xs={12} md={4}>
                <div className="parallax-box text-grey">
                  <h2 className="count">456</h2>
                  <h5>Shoes Delivered</h5>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="parallax-box text-grey">
                  <h2 className="count">560</h2>
                  <h5>New Articles</h5>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="parallax-box text-grey">
                  <h2 className="count">786</h2>
                  <h5>Happy Customers</h5>
                </div>
              </Col>
            </div>
          </Col>
        </Row>
        <Row className="products-fade wow" data-wow-delay=".8s">
          <div className="owl-products owl-carousel owl-theme wow fadeInUp">

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg1} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Salomon Sneakers</h5>
                <a onClick={() => morphicWindow('morphic-window1')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg2} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Nike Air Max</h5>
                <a onClick={() => morphicWindow('morphic-window2')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg3} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Air Jordan</h5>
                <a onClick={() => morphicWindow('morphic-window3')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg4} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Adidas Consortium</h5>
                <a onClick={() => morphicWindow('morphic-window4')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg5} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Nike Air Mag</h5>
                <a onClick={() => morphicWindow('morphic-window5')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>

            <div className="team-box item">

              <div className="team-image">
                <img src={productImg6} alt="image" />
              </div>

              <div className="team-text">
                <h5 className="main-font">Nike Syracuse</h5>
                <a onClick={() => morphicWindow('morphic-window6')} className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0">View Detail</a>
              </div>
            </div>
          </div>
        </Row>

        <a className="circle" id="team-circle-left"><i className="lni lni-chevron-left" /></a>
        <a className="circle" id="team-circle-right"><i className="lni lni-chevron-right" /></a>
      </Container>
    </section>;
};
export default ProductSwiper;