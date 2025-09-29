import { useEffect } from 'react';
import p1Img from '../assets/img/p1.jpg';
import p2Img from '../assets/img/p2.jpg';
import p3Img from '../assets/img/p3.jpg';
import p4Img from '../assets/img/p4.jpg';
import "@vendor/js/jquery.fancybox.min.js";
import "@vendor/js/jquery.cubeportfolio.min.js";
import { Col, Container, Row } from 'react-bootstrap';
const IndexPortfolio = () => {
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
      animationType: 'fadeOut',
      gapHorizontal: 50,
      gapVertical: 50,
      gridAdjustment: 'responsive',
      caption: 'zoom',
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
        if ($(this).css('left') !== "0px") {
          $(this).addClass("even");
        }
      });
    }).on('onAfterLoadMore.cbp', function () {
      const $this = $(this);
      $("#js-loadMore-lightbox-gallery a").addClass("d-none");
      $("#js-loadMore-lightbox-gallery").addClass("active-outer");
      $this.find(".cbp-wrapper").find(".cbp-item:not(.cbp-item-off)").each(function () {
        $(this).removeClass("even");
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
    if ($('.portfolio-sec').length) {
      const offset = $('.portfolio-sec').offset();
      if (offset) {
        const portTarget = offset.top;
        const hash = window.location.hash;
        const target = $(hash);
        if (hash === "#company-portfolio-section") {
          const newHeight = portTarget - 806;
          if (target.length) {
            $('html,body').stop().animate({
              scrollTop: newHeight //offsets for fixed header
            }, 'linear');
          }
        }
      }
    }
  }, []);
  return <section className="portfolio-sec company-portfolio-section padding-top" id="company-portfolio-section">
      <Container>
        <div className="section-heading">
          <Row>
            <Col lg={6} className="wow fadeInUp text-center text-lg-left" data-wow-delay="300ms">
              <h4 className="heading">OUR <span>AMAZING PORTFOLIO</span></h4>
            </Col>
            <Col md={12} className="pt-5">
              <div id="js-filters-mosaic" className="cbp-l-filters-button wow fadeInUp text-center text-lg-left" data-wow-delay="350ms">
                <div data-filter="*" className="cbp-filter-item-active cbp-filter-item"> ALL</div>
                <div data-filter=".web" className="cbp-filter-item">WEB DESIGN</div>
                <div data-filter=".logo" className="cbp-filter-item">LOGO DESIGN</div>
                <div data-filter=".mobile" className="cbp-filter-item">MOBILE APP</div>
                <div data-filter=".development" className="cbp-filter-item">DEVELOPMENT</div>
              </div>
              <div id="js-grid-mosaic" className="cbp cbp-l-grid-mosaic">
                <div className="cbp-item web logo">
                  <a href={p1Img} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={p1Img} alt="img" />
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
                <div className="cbp-item mobile web">
                  <a href={p2Img} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={p2Img} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Web Design</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="cbp-item print logo development web mobile">
                  <a href={p3Img} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={p3Img} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Logo Design</h4>
                        <p className="p-hover-des">35 WP Anniversary</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="cbp-item logo development">
                  <a href={p4Img} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
                    <div className="cbp-caption-defaultWrap">
                      <img src={p4Img} alt="img" />
                    </div>
                    <div className="cbp-caption-activeWrap portfolio-hover-effect d-flex align-items-end">
                      <div className="portfolio-inner-content">
                        <span />
                        <span />
                      </div>
                      <div className="hover-text">
                        <h4 className="p-hover-title">Development</h4>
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
                    <h4 className="p-num">530</h4>
                    <span className="p-text">Projects for Our amazing Clients</span>
                  </Col>
                  <Col xs={5} lg={2} className="d-flex justify-content-end align-items-center"><button className="btn green-btn rounded-pill">VIEW ALL<span /><span /><span /><span /></button> </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>;
};
export default IndexPortfolio;