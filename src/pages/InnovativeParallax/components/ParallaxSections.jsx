import { useEffect } from 'react';
import image1 from '../assets/img/gallery-thumb1.jpg';
import image2 from '../assets/img/gallery-thumb2.jpg';
import image3 from '../assets/img/gallery-thumb3.jpg';
import image4 from '../assets/img/gallery-thumb4.jpg';
import image5 from '../assets/img/gallery-thumb5.jpg';
import portfolio1 from '../assets/img/single-portfolio1.jpg';
import portfolio2 from '../assets/img/single-portfolio2.jpg';
import portfolio3 from '../assets/img/single-portfolio3.jpg';
import portfolio4 from '../assets/img/single-portfolio4.jpg';
import portfolio5 from '../assets/img/single-portfolio5.jpg';
import portfolio6 from '../assets/img/single-portfolio6.jpg';
import portfolio7 from '../assets/img/single-portfolio7.jpg';
import portfolio8 from '../assets/img/single-portfolio8.jpg';
import portfolio9 from '../assets/img/single-portfolio9.jpg';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import '@vendor/js/parallaxie.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const ParallaxSections = () => {
  const images = [image1, image2, image3, image4, image5];
  useEffect(() => {
    const windowWidth = $(window).width();
    if (windowWidth && windowWidth > 992) {
      $(".parallax").parallaxie({
        speed: 0.55,
        offset: 0
      });
    }
  }, []);
  return <>
      <section className="single-items center-block parallax m-0" id="home" style={{
      background: `url("${portfolio1}")`
    }}>
        <Container>
          <Row>
            <Col md={12} className="center-col">
              <div className="area-heading text-center wow fadeInUp">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  Our <strong>Creative </strong>Studio</h3>
                <p className="text-white font-weight-300">Graphics, Designing, Branding, Development</p>
                <a data-fancybox="group-two" href={portfolio1} className="btn btn-transparent-white btn-rounded btn-rounded btn-large mt-3">Learn More</a>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-one" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block parallax" id="creative" style={{
      background: `url("${portfolio2}")`
    }}>
        <Container>
          <Row>
            <Col lg={6} />
            <Col lg={6} className="center-col">
              <div className="area-heading text-right wow fadeInRight">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-two" href={portfolio2}>Be <strong>Innovative</strong></a>
                </h3>
                <p className="text-white font-weight-300">The integration of web fonts has always been one of the largest contributing factors to diversity in the overall look and feel of websites today just like.</p>
                <p className="text-white font-weight-300">Nature, Shore, Stars</p>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-two" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block parallax" id="corporate" style={{
      background: `url("${portfolio3}")`
    }}>
        <Container>
          <Row>
            <Col lg={6} md={8}>
              <div className="area-heading text-left wow fadeInLeft">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-three" href={portfolio3}>MegaOne <strong>Studio</strong></a>
                </h3>
                <p className="text-white">Media, Culture, Colors</p>
                <a className="btn btn-transparent-white btn-rounded btn-large mt-3" data-fancybox="group-three" href={portfolio3}>View More</a>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-three" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block parallax" id="social" style={{
      background: `url("${portfolio4}")`
    }}>
        <Container>
          <Row>
            <Col md={12} className="center-col">
              <div className="area-heading text-right wow fadeInRight">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-four" href={portfolio4}>Social <strong> Market</strong></a>
                </h3>
                <p className="text-white">Creative, Branding, Graphics</p>
                <a className="btn btn-transparent-white btn-rounded btn-large mt-3" data-fancybox="group-four" href={portfolio4}>View More</a>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-four" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block parallax" id="seo" style={{
      background: `url("${portfolio5}")`
    }}>
        <Container>
          <Row>
            <Col lg={6} md={8}>
              <div className="area-heading text-left wow fadeInLeft">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-five" href={portfolio5}>MegaOne <strong>SEO</strong></a>
                </h3>
                <p className="text-white">The integration of web fonts has always been one of the largest contributing factors to diversity in the overall look and feel of websites today vs, yesterday. Fonts, just like images.</p>
                <p className="text-white">Fashion, Graphics</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="single-items center-block parallax" id="marketing" style={{
      background: `url("${portfolio6}")`
    }}>
        <Container>
          <Row>
            <Col md={12} className="center-col">
              <div className="area-heading text-right wow fadeInRight">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-six" href={portfolio6}>MegaOne <strong>Marketing</strong> </a>
                </h3>
                <p className="text-white">Fashion, Brands, Colors</p>
                <a className="btn btn-transparent-white btn-rounded btn-large mt-3" data-fancybox="group-six" href={portfolio6}>View More</a>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-six" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block item-seven parallax" style={{
      background: `url("${portfolio7}")`
    }}>
        <Container>
          <Row>
            <Col lg={6} md={8}>
              <div className="area-heading text-left wow fadeInLeft">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-seven" href={portfolio7}>Cultivate <strong>Inspired</strong></a>
                </h3>
                <p className="text-white">The integration of web fonts has always been one of the largest contributing factors to diversity in the overall look and feel of websites today vs, yesterday. Fonts, just like images.</p>
                <p className="text-white">Fruits, Vegetables</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="single-items center-block parallax" id="agency" style={{
      background: `url("${portfolio8}")`
    }}>
        <Container>
          <Row>
            <Col md={12} className="center-col">
              <div className="area-heading text-right wow fadeInRight">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-eight" href={portfolio8}>Best <strong>Solutions</strong></a>
                </h3>
                <p className="text-white">Creative, Brandind, Graphics</p>
                <a className="btn btn-transparent-white btn-rounded btn-large mt-3" data-fancybox="group-eight" href={portfolio8}>View More</a>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-eight" data-thumb={image} href={image} />)}
        </div>
      </section>

      <section className="single-items center-block parallax" style={{
      background: `url("${portfolio9}")`
    }}>
        <Container>
          <Row>
            <Col md={5} sm={8} className="col-xs-11">
              <div className="area-heading text-left wow fadeInLeft">
                <h3 className="area-title text-capitalize alt-font text-white mb-2 font-weight-100">
                  <a data-fancybox="group-nine" href={portfolio9}>Small <strong>Businesses</strong></a>
                </h3>
                <p className="text-white">The integration of web fonts has always been one of the largest contributing factors to diversity in the overall look and feel of websites today vs, yesterday. Fonts, just like images.</p>
                <p className="text-white">Fruits, Vegetables</p>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hidden">
          {images.map((image, idx) => <a key={idx} data-fancybox="group-nine" data-thumb={image} href={image} />)}
        </div>
      </section>
    </>;
};
export default ParallaxSections;