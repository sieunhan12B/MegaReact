import { useEffect, useRef } from 'react';
import galleryThumb2 from '../assets/img/gallery-thumb2.jpg';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const StandaloneHero = () => {
  const sliderSecRef = useRef(null);
  useEffect(() => {
    const width = $(window).width();
    if (width && width > 780) {
      $('.slider-area,.slider-sec,header').mousemove(function (e) {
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
    if (sliderSecRef.current) {
      const offset = $(".slider-sec").offset();
      if (offset) {
        const sliderHeight = offset.top;
        $(window).on('scroll', function () {
          const offsetTop = $(this).scrollTop();
          if (offsetTop && offsetTop > 260) {
            // Set position from top to add class
            if ($('.slider-sec').css({
              "margin-top": sliderHeight
            })) {
              $('.inner-header').addClass('header-appear');
            }
          } else if ($('.slider-sec').css({
            "margin-top": "-40px"
          })) {
            $('.inner-header').removeClass('header-appear');
          }
        });
      }
    }
  }, []);
  return <section id="slider-sec" className="slider-sec" ref={sliderSecRef}>
      <div className="overlay" />
      <Container>
        <Row className="position-relative slider-row">
          <div className="inner-overlay" />
          <Col xs={12} lg={6} className="d-flex align-items-center text-center text-lg-left">
            <div className="inner-slider-content">
              <h4>STANDALONE</h4>
              <div className="crumbs">
                <nav aria-label="breadcrumb" className="breadcrumb-items">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/creative-startup">Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/creative-startup/standalone">Standalone</Link></li>
                  </ol>
                </nav>
              </div>
            </div>
          </Col>
          <Col xs={12} lg={6} data-depth="0.1">
            <img src={galleryThumb2} />
          </Col>
        </Row>
      </Container>
    </section>;
};
export default StandaloneHero;