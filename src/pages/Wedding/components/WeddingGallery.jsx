import { useEffect } from 'react';
import g1Img from '../assets/img/g1.jpg';
import g2Img from '../assets/img/g2.jpg';
import g3Img from '../assets/img/g3.jpg';
import g4Img from '../assets/img/g4.jpg';
import g5Img from '../assets/img/g5.jpg';
import g6Img from '../assets/img/g6.jpg';
import speakerBg1 from '../assets/img/speaker_bg1.jpg';
import '@vendor/css/cubeportfolio.min.css';
import '@vendor/js/jquery.cubeportfolio.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const WeddingGallery = () => {
  useEffect(() => {
    $('#js-grid-full-width').cubeportfolio({
      filters: '#js-filters-full-width',
      layoutMode: 'mosaic',
      sortByDimension: true,
      defaultFilter: '*',
      animationType: 'fadeOutTop',
      gapHorizontal: 0,
      gapVertical: 0,
      gridAdjustment: 'responsive',
      mediaQueries: [{
        width: 1500,
        cols: 3
      }, {
        width: 1100,
        cols: 3
      }, {
        width: 800,
        cols: 3
      }, {
        width: 480,
        cols: 2,
        options: {
          caption: ' ',
          gapHorizontal: 10,
          gapVertical: 10
        }
      }],
      caption: 'zoom',
      displayType: 'fadeIn',
      displayTypeSpeed: 100,
      // lightbox
      lightboxDelegate: '.cbp-lightbox',
      lightboxGallery: true,
      lightboxTitleSrc: 'data-title',
      lightboxCounter: '<div class="cbp-popup-lightbox-counter">{{current}} of {{total}}</div>',
      plugins: {
        loadMore: {
          element: '#js-loadMore-full-width',
          action: 'auto',
          loadItems: 3
        }
      }
    });
  }, []);
  return <div className="portfolio-sec" id="portfolio-sec" style={{
    background: `url("${speakerBg1}")`
  }}>
      <Container>
        <Row>
          <Col xs={12} className="text-center portfolio-heading">
            <span className="sub-heading">Our Wedding Collection</span>
            <h4 className="large-heading">Our Amazing Gallery</h4>
            <span className="fly-line" />
          </Col>
        </Row>
      </Container>
      <div id="js-filters-full-width" className="cbp-l-filters-alignCenter">
        <div data-filter="*" className="cbp-filter-item-active cbp-filter-item rounded-pill">
          All <div className="cbp-filter-counter" />
        </div>
        <div data-filter=".Couples" className="cbp-filter-item rounded-pill">
          Couples <div className="cbp-filter-counter" />
        </div>
        <div data-filter=".Bride" className="cbp-filter-item rounded-pill">
          Bride <div className="cbp-filter-counter" />
        </div>
        <div data-filter=".Wedding" className="cbp-filter-item rounded-pill">
          Wedding <div className="cbp-filter-counter" />
        </div>
        <div data-filter=".Ceremony" className="cbp-filter-item rounded-pill">
          Ceremony <div className="cbp-filter-counter" />
        </div>
      </div>
      <div id="js-grid-full-width" className="cbp">
        <div className="cbp-item Wedding">
          <a href={g1Img} className="cbp-caption cbp-lightbox" data-title="Gala Event<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g1Img} alt="image" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Making Love</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item  Bride Wedding">
          <a href={g2Img} className="cbp-caption cbp-lightbox" data-title="Music Festival <br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g2Img} alt="image" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Modest Bride</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Couples Wedding Ceremony">
          <a href={g3Img} className="cbp-caption cbp-lightbox" data-title="Sufi Night Event<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g3Img} data-cbp-src={g3Img} width={650} height={340} />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Couples</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item  Couples Ceremony">
          <a href={g4Img} className="cbp-caption cbp-lightbox" data-title="Singing Concert<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g4Img} data-cbp-src={g4Img} width={650} height={670} />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Stylish Couples</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Couples Wedding">
          <a href={g6Img} className="cbp-caption cbp-lightbox" data-title="Mega Festival<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g6Img} alt="image" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Wedding Reception</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item sufi Bride Ceremony">
          <a href={g5Img} className="cbp-caption cbp-lightbox" data-title="Day Concert<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={g5Img} alt="image" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Bridesmaid</div>
                  <div className="cbp-l-caption-desc"><span className="fly-line" /></div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>;
};
export default WeddingGallery;