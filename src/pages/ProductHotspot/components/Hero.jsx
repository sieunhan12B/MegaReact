import { useEffect } from 'react';
import bannerProductImg from '../assets/images/banner-product.png';
import { Col, Container, Row } from 'react-bootstrap';
const Hero = () => {
  useEffect(() => {
    const width = $(window).width();
    if (width && width > 991) {
      $('#home-banner').mousemove(function (e) {
        $('[data-depth]').each(function () {
          const depth = $(this).data('depth');
          const amountMovedX = e.pageX * -depth / 4;
          const amountMovedY = e.pageY * -depth / 4;
          $(this).css({
            'transform': 'translate3d(' + amountMovedX + 'px,' + amountMovedY + 'px, 0)'
          });
        });
      });
    }
  }, []);
  return <section className="section slide1 p-0" id="home-banner">
      <div className="slider-area" id="slider-area">
        <div className="bg-overlay bg-green opacity-8" />
        <Container>
          <Row className="align-items-center">
            <Col xs={12} md={6}>
              <h1 className="main-font font-weight-bold text-grey content1 wow" data-wow-delay=".4s">Premium <span className="d-block main-color">Air Max Sneakers </span></h1>
              <p className="alt-font text-grey my-3 content1 wow" data-wow-delay=".6s">Lorem ipsum is simply dummy text of the printing and typesetting. Lorem Ipsum has been the industry’s standard dummy. </p>
              <a href="#all-products" className="btn btn-medium btn-rounded btn-trans text-capitalize mt-3 mb-5 mb-md-0 content1 wow" data-wow-delay=".8s">View More</a>
            </Col>
            <Col xs={12} md={6} className="section1right wow" data-wow-delay=".8s">
              <div className="banner-image" data-depth="0.07">
                <img src={bannerProductImg} alt="Banner-Product" />
              </div>
            </Col>
          </Row>
        </Container>

        <div className="circle-one circle1fade wow" data-wow-delay=".2s">
          <span data-tootik="Comfortable" data-tootik-conf="top invert square shadow">
            <a href="">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>

        <div className="circle-two circle2fade wow" data-wow-delay=".4s">
          <span data-tootik="Flexible Sole" data-tootik-conf="bottom invert square shadow">
            <a href="">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>

        <div className="circle-three circle3fade wow" data-wow-delay=".6s">
          <span data-tootik="Soft Leather" data-tootik-conf="top invert square shadow">
            <a href="">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>

        <div className="circle-four circle4fade wow" data-wow-delay=".8s">
          <span data-tootik="Light Weight" data-tootik-conf="bottom invert square shadow">
            <a href="">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>

        <div className="circle-five circle5fade wow" data-wow-delay=".95s">
          <span data-tootik="Arch Support" data-tootik-conf="top invert square shadow">
            <a href="">
              <span className="animated-circle position-relative" />
            </a>
          </span>
        </div>
      </div>
    </section>;
};
export default Hero;