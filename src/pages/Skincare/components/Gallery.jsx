import { useEffect } from 'react';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import '@vendor/css/cubeportfolio.min.css';
import "@vendor/js/jquery.cubeportfolio.min.js";
import work1 from '../assets/img/work-1.jpg';
import work2 from '../assets/img/work-2.jpg';
import work3 from '../assets/img/work-3.jpg';
import work4 from '../assets/img/work-4.jpg';
import work5 from '../assets/img/work-5.jpg';
import work6 from '../assets/img/work-6.jpg';
import work7 from '../assets/img/work-7.jpg';
import work8 from '../assets/img/work-8.jpg';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const Gallery = () => {
  useEffect(() => {
    $('#js-grid-mosaic-flat').cubeportfolio({
      filters: '#js-filters-mosaic-flat',
      layoutMode: 'mosaic',
      sortByDimension: true,
      mediaQueries: [{
        width: 1500,
        cols: 6
      }, {
        width: 1100,
        cols: 4
      }, {
        width: 800,
        cols: 3
      }, {
        width: 480,
        cols: 1,
        options: {
          gapHorizontal: 15,
          gapVertical: 15
        }
      }],
      defaultFilter: '*',
      animationType: 'fadeOutTop',
      gapHorizontal: 0,
      gapVertical: 0,
      gridAdjustment: 'responsive',
      caption: 'zoom',
      // lightbox
      lightboxDelegate: '.cbp-lightbox',
      lightboxGallery: true,
      lightboxTitleSrc: 'data-title',
      plugins: {
        loadMore: {
          element: '#js-loadMore-mosaic-flat',
          action: 'click',
          loadItems: 3
        }
      }
    });
  }, []);
  return <section className="gallery" id="gallery">
      <Container>
        <div className="gallery-heading wow fadeInDown" data-wow-delay="400ms">
          <p className="text-center subheading opacity-6">Lorem ipsum dolor sit amet </p>
          <h2 className="text-center heading">Skin Care Gallery</h2>
        </div>
        <div id="js-filters-mosaic-flat" className="cbp-l-filters-buttonCenter wow fadeInDown" data-wow-delay="400ms">
          <div data-filter="*" className="cbp-filter-item-active cbp-filter-item"> All </div>
          <span className="margin-line">/</span>
          <div data-filter=".skincare" className="cbp-filter-item"> Skin Care </div>
          <span className="margin-line">/</span>
          <div data-filter=".skintreatment" className="cbp-filter-item">
            Skin Treatments
          </div>
          <span className="margin-line">/</span>
          <div data-filter=".facecare" className="cbp-filter-item">
            Face Care
          </div>
          <span className="margin-line">/</span>
          <div data-filter=".scarstreatment" className="cbp-filter-item">
            Skin Scars Treatment
          </div>
          <span className="margin-line">/</span>
          <div data-filter=".others" className="cbp-filter-item"> Others </div>
        </div>
        <div id="js-grid-mosaic-flat" className="cbp cbp-l-grid-mosaic-flat">
          <div className="cbp-item skincare skintreatment facecare others">
            <a href={work1} className="cbp-caption cbp-lightbox" data-title="Bolt UI<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work1} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title ">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item facecare scarstreatment">
            <a href={work2} className="cbp-caption cbp-lightbox" data-title="World Clock<br>by Paul Flavius Nechita">
              <div className="cbp-caption-defaultWrap">
                <img src={work2} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item facecare scarstreatment others">
            <a href={work4} className="cbp-caption cbp-lightbox" data-title="WhereTO App<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work4} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item skincare facecare scarstreatment">
            <a href={work3} className="cbp-caption cbp-lightbox" data-title="Seemple* Music<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work3} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item skintreatment skincare ">
            <a href={work5} className="cbp-caption cbp-lightbox" data-title="iDevices<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work5} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item facecare scarstreatment skincare">
            <a href={work6} className="cbp-caption cbp-lightbox" data-title="Remind~Me Widget<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work6} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item skintreatment others">
            <a href={work7} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
              <div className="cbp-caption-defaultWrap">
                <img src={work7} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item skintreatment skincare others">
            <a href={work8} className="cbp-caption cbp-lightbox" data-title="Digital Menu<br>by Cosmin Capitanu">
              <div className="cbp-caption-defaultWrap">
                <img src={work8} />
              </div>
              <div className="cbp-caption-activeWrap">
                <div className="cbp-l-caption-alignCenter">
                  <div className="cbp-l-caption-body">
                    <div className="plus" />
                    <div className="title">Skin Treatments</div>
                    <div className="cbp-l-caption-desc">Our latest skin treatments</div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div className="cbp-item skintreatment skincare">
            <a href={work8} className="cbp-caption cbp-lightbox" data-title="Digital Menu<br>by Cosmin Capitanu">
            </a>
          </div>
        </div>
        <div className="cube-button">
          <Link className="btn button btn-rounded pink-btn btn-hvr-black" to="/skincare/standalone">LEARN MORE</Link>
        </div>
      </Container>
    </section>;
};
export default Gallery;