import { useEffect } from 'react';
import work1 from '../assets/images/work-1.jpg';
import work2 from '../assets/images/work-2.jpg';
import work3 from '../assets/images/work-3.jpg';
import work4 from '../assets/images/work-4.jpg';
import '@vendor/css/cubeportfolio.min.css';
import '@vendor/js/jquery.cubeportfolio.min.js';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const Portfolio = () => {
  useEffect(() => {
    $('#js-grid-mosaic').cubeportfolio({
      filters: '#js-filters-mosaic',
      layoutMode: 'grid',
      sortByDimension: true,
      mediaQueries: [{
        width: 1500,
        cols: 2
      }, {
        width: 1100,
        cols: 2
      }, {
        width: 768,
        cols: 1
      }, {
        width: 480,
        cols: 1,
        options: {
          gapHorizontal: 60
        }
      }],
      defaultFilter: '*',
      animationType: 'fadeIn',
      gapHorizontal: 50,
      gapVertical: 50,
      gridAdjustment: 'responsive',
      caption: 'zoom',
      // lightbox
      lightboxDelegate: '.cbp-lightbox',
      lightboxGallery: true,
      lightboxTitleSrc: 'data-title',
      lightboxCounter: '<div class="cbp-popup-lightbox-counter">{{current}} of {{total}}</div>',
      plugins: {
        loadMore: {
          element: "#js-loadMore-lightbox-gallery",
          action: "click",
          loadItems: 5
        }
      }
    }).on('initComplete.cbp', function () {
      // your functionality
      const $this = $(this);
      if ($(".cbp-filter-item-active").attr("data-filter") === "*") {
        $("#js-loadMore-lightbox-gallery").addClass("active");
      } else {
        $("#js-loadMore-lightbox-gallery").removeClass("active");
      }
      $this.find(".cbp-wrapper").find(".cbp-item:not(.cbp-item-off)").each(function () {
        $(this).removeClass("even");
        console.log();
        if ($(this).css('left') !== "0px") {
          $(this).addClass("even");
        }
      });
    }).on('onAfterLoadMore.cbp', function () {
      // your functionality
      const $this = $(this);
      $("#js-loadMore-lightbox-gallery a").addClass("d-none");
      $("#js-loadMore-lightbox-gallery").addClass("active-outer");
      $this.find(".cbp-wrapper").find(".cbp-item:not(.cbp-item-off)").each(function () {
        $(this).removeClass("even");
        console.log();
        if ($(this).css('left') !== "0px") {
          $(this).addClass("even");
        }
      });
    }).on('filterComplete.cbp', function () {
      // your functionality
      const $this = $(this);
      if ($(".cbp-filter-item-active").attr("data-filter") === "*") {
        $("#js-loadMore-lightbox-gallery").addClass("active");
        $("#js-loadMore-lightbox-gallery").removeClass("d-none");
      } else {
        $("#js-loadMore-lightbox-gallery").removeClass("active");
        $("#js-loadMore-lightbox-gallery").addClass("d-none");
      }
      $this.find(".cbp-wrapper").find(".cbp-item:not(.cbp-item-off)").each(function () {
        $(this).removeClass("even");
        if ($(this).css('left') !== "0px") {
          $(this).addClass("even");
        }
      });
    });
  }, []);
  return <section className="portfolio-sec company-portfolio-section" id="company-portfolio-section">
      <Container>
        <div className="section-heading">
          <Row>
            <Col lg={6} className="wow fadeInUp text-center text-lg-left" data-wow-delay="300ms">
              <h1 className="portfolio-heading"><span className="d-block">check my</span> Amazing Portfolio</h1>
            </Col>
            <Col md={12} className="pt-4 pt-md-5">
              <div id="js-filters-mosaic" className="cbp-l-filters-button wow fadeInUp text-center text-lg-left" data-wow-delay="350ms">
                <div data-filter="*" className="cbp-filter-item-active cbp-filter-item">All</div>
                <div data-filter=".web" className="cbp-filter-item">Living Room</div>
                <div data-filter=".logo" className="cbp-filter-item">Corporate</div>
                <div data-filter=".mobile" className="cbp-filter-item">Custom design</div>
                <div data-filter=".development" className="cbp-filter-item">Other</div>
              </div>
              <div id="js-grid-mosaic" className="cbp cbp-l-grid-mosaic">
                <div className="cbp-item web logo">
                  <a href={work1} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={work1} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Creative</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="cbp-item print mobile web">
                  <a href={work2} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={work2} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Creative Design</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="cbp-item print logo development web mobile">
                  <a href={work3} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={work3} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Amazing</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="cbp-item logo development">
                  <a href={work4} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={work4} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Flowers design</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
              <div id="js-loadMore-lightbox-gallery" className="cbp-l-loadMore-button text-data wow fadeInUp" data-wow-delay="650ms">
                <Row className="portfolio-foot-detail text-data-inner">
                  <Col xs={7} lg={4} className="offset-lg-6 text-left pl-4">
                    <span className="p-text">We've Completed More Then</span>
                    <h4 className="p-num text-green">530</h4>
                    <span className="p-text">Projects for Our amazing Clients</span>
                  </Col>
                  <Col xs={5} lg={2} className="d-flex justify-content-end align-items-center"><Link to="/interior-designer/standalone" className="btn black-and-white-btn rounded-pill">VIEW ALL</Link></Col>
                </Row>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>;
};
export default Portfolio;