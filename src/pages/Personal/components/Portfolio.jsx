import { useEffect } from 'react';
import port1 from '../assets/img/port-1.jpg';
import port2 from '../assets/img/port-2.jpg';
import port3 from '../assets/img/port-3.jpg';
import port4 from '../assets/img/port-4.jpg';
import port5 from '../assets/img/port-5.jpg';
import '@vendor/css/cubeportfolio.min.css';
import '@vendor/js/jquery.cubeportfolio.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const Portfolio = () => {
  useEffect(() => {
    $('#js-grid-mosaic-flat').cubeportfolio({
      layoutMode: 'mosaic',
      sortByDimension: true,
      mediaQueries: [{
        width: 800,
        cols: 3
      }, {
        width: 767,
        cols: 2
      }, {
        width: 480,
        cols: 1
      }],
      gapHorizontal: 15,
      gapVertical: 15,
      gridAdjustment: 'responsive',
      caption: 'zoom',
      lightboxDelegate: '.cbp-lightbox',
      lightboxGallery: true,
      lightboxTitleSrc: 'data-title'
    });
  }, []);
  return <section id="portfolio" className="pt-page-4 vh-100 align-items-center d-flex" data-id="portfolio">
      <Container>
        <Row className="align-items-lg-center">
          <Col lg={12}>
            <div id="js-grid-mosaic-flat" className="cbp cbp-l-grid-mosaic-flat">
              <div className="cbp-item">
                <a href={port1} className="cbp-caption cbp-lightbox">
                  <div className="cbp-caption-defaultWrap">
                    <img src={port1} alt="port-1" />
                  </div>
                  <div className="cbp-caption-activeWrap">
                    <i className="lni-arrow-right p-icon" />
                    <div className="port-content">
                      <p className="mb-1 main-color">Elegent | Images</p>
                      <h5>Latest Work</h5>
                    </div>
                  </div>
                </a>
              </div>
              <div className="cbp-item">
                <a href={port2} className="cbp-caption cbp-lightbox">
                  <div className="cbp-caption-defaultWrap">
                    <img src={port2} alt="port-1" />
                  </div>
                  <div className="cbp-caption-activeWrap">
                    <i className="lni-arrow-right p-icon" />
                    <div className="port-content">
                      <p className="mb-1 main-color">Elegent | Images</p>
                      <h5>Latest Work</h5>
                    </div>
                  </div>
                </a>
              </div>
              <div className="cbp-item">
                <a href={port3} className="cbp-caption cbp-lightbox">
                  <div className="cbp-caption-defaultWrap">
                    <img src={port3} alt="port-1" />
                  </div>
                  <div className="cbp-caption-activeWrap">
                    <i className="lni-arrow-right p-icon" />
                    <div className="port-content">
                      <p className="mb-1 main-color">Elegent | Images</p>
                      <h5>Latest Work</h5>
                    </div>
                  </div>
                </a>
              </div>
              <div className="cbp-item">
                <a href={port4} className="cbp-caption cbp-lightbox">
                  <div className="cbp-caption-defaultWrap">
                    <img src={port4} alt="port-1" />
                  </div>
                  <div className="cbp-caption-activeWrap">
                    <i className="lni-arrow-right p-icon" />
                    <div className="port-content">
                      <p className="mb-1 main-color">Elegent | Images</p>
                      <h5>Latest Work</h5>
                    </div>
                  </div>
                </a>
              </div>
              <div className="cbp-item">
                <a href={port5} className="cbp-caption cbp-lightbox">
                  <div className="cbp-caption-defaultWrap">
                    <img src={port5} alt="port-1" />
                  </div>
                  <div className="cbp-caption-activeWrap">
                    <i className="lni-arrow-right p-icon" />
                    <div className="port-content">
                      <p className="mb-1 main-color">Elegent | Images</p>
                      <h5>Latest Work</h5>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Portfolio;