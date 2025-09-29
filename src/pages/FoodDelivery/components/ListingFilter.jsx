import noUiSlider from 'nouislider';
import { useEffect, useRef } from 'react';
import "select2/dist/js/select2.js";
import "select2/dist/css/select2.min.css";
import 'nouislider/dist/nouislider.min.css';
import "../assets/css/range-slider.css";
// import "../assets/css/select2.min.css"
import "../assets/css/style.css";
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const ListingFilter = () => {
  const sliderRangeRef = useRef(null);
  const sliderMinRef = useRef(null);
  const sliderMaxRef = useRef(null);
  const set1SelectRef = useRef(null);
  const set2SelectRef = useRef(null);
  useEffect(() => {
    jQuery(function ($) {
      if (sliderRangeRef.current) {
        const marginSlider = sliderRangeRef.current;
        noUiSlider.create(marginSlider, {
          start: [0, 800],
          margin: 30,
          step: 1,
          connect: true,
          range: {
            'min': 0,
            'max': 1000
          }
        });
        const marginMin = sliderMinRef.current,
          marginMax = sliderMaxRef.current;
        if (marginMax && marginMin) {
          marginSlider.noUiSlider.on('update', function (values, handle) {
            const str = values[handle];
            const res = str.split(".");
            if (handle) {
              marginMax.innerHTML = "$" + res[0];
            } else {
              marginMin.innerHTML = "$" + res[0] + " - ";
            }
          });
        }
      }
      const width = $(window).width();
      if (width && width > 991) {
        if ($('.product-filter-nav').length) {
          const filterOffset = $('.product-filter-nav').offset();
          if (filterOffset) {
            const x = filterOffset.top;
            $(window).on('scroll', function () {
              const scrollTop = $(this).scrollTop();
              if (scrollTop && scrollTop > x) {
                $('.product-filter-nav').addClass('change-position');
                $('.select2-dropdown').addClass('change-select2');
              } else {
                $('.product-filter-nav').removeClass('change-position');
                $('.select2-dropdown').removeClass('change-select2');
              }
            });
          }
        }
      }
      if (set1SelectRef.current) {
        const width = $(window).width();
        if (width && width < 991) {
          $(set1SelectRef.current).select2({
            placeholder: "",
            multiple: true,
            allowClear: true,
            closeOnSelect: false,
            width: '350px'
            // data: treeData,
          });
        } else {
          // TODO fn, select2 not working
          $(set1SelectRef.current).select2();
        }
      }
      if (set2SelectRef.current) {
        const width = $(window).width();
        if (width && width < 991) {
          $(set2SelectRef.current).select2({
            placeholder: "",
            multiple: true,
            allowClear: true,
            closeOnSelect: false,
            width: '350px'
            // data: treeData,
          });
        } else {
          $(set2SelectRef).select2();
        }
      }
    });
  }, []);
  return <div className="filter-form product-filter-nav bg-2" id="filter-form">
      <Container>
        <Row>
          <Col xs={12}>
            <form className="row contact-form" id="contact-form-data">
              <Col xs={12} id="result" />
              <Col xs={12} lg={10} className="d-inline-block d-lg-flex align-items-center text-center text-lg-left">
                <Row className="no-gutters w-100">
                  <Col xs={12} lg={4}>
                    <div className="form-group d-block">
                      <div className="product-price mt-4">
                        <div id="slider-range" ref={sliderRangeRef} className="w-100" />
                        <p className="price-num mt-3 mt-lg-2" style={{
                        color: '#fff'
                      }}>Price: <span ref={sliderMinRef} />  <span ref={sliderMaxRef} /></p>
                      </div>
                    </div>
                  </Col>
                  <Col xs={12} lg={4} className="m-auto">
                    <div className="form-group">
                      <label><i className="lni lni-dinner" /></label>
                      <select className="form-control w-100" ref={set1SelectRef} id='set1'>
                        <option className="selected hidden disabled" hidden>Restaurant Type</option>
                        <option value="Mega Restaurant">Mega Restaurant</option>
                        <option value="The Fast Food">The Fast Food</option>
                        <option value="The Green Bakery">Green Bakery</option>
                      </select>
                    </div>
                  </Col>
                  <Col xs={12} lg={4} className="m-auto">
                    <div className="form-group">
                      <label><i className="lni lni-map-marker" /></label>
                      <select className="form-control" ref={set2SelectRef} id='set2'>
                        <option className="selected" hidden>Restaurant Location</option>
                        <option value="New York">New York</option>
                        <option value="London">London</option>
                        <option value="Paris">Paris</option>
                      </select>
                    </div>
                  </Col>
                </Row>
              </Col>
              <Col xs={12} lg={2} className="d-flex align-items-center">
                <Link to="/food-delivery/restaurant-listing" className="btn main-btn rounded-pill w-100 contact_btn">FILTER</Link>
              </Col>
            </form>
          </Col>
        </Row>
      </Container>
    </div>;
};
export default ListingFilter;