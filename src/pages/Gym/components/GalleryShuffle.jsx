import { useEffect } from 'react';
import { workoutGalleryData } from './data';
import '@vendor/css/jquery.fancybox.min.css';
import '@vendor/css/cubeportfolio.min.css';
import '@vendor/js/jquery.fancybox.min.js';
import '@vendor/js/jquery.cubeportfolio.min.js';
import '@vendor/js/parallaxie.min.js';
import '@vendor/js/jquery.appear.js';
// import '@vendor/js/modernizr.custom.97074.js'
// import '@vendor/js/hover-item.js'
import '@vendor/js/isotope.pkgd.min.js';
// import '@vendor/js/jquery.hoverdir.js'
import '@vendor/js/jquery-ui.bundle.js';
import '@vendor/js/flip.js';
import { Col, Container, Row } from 'react-bootstrap';
const GalleryShuffle = () => {
  useEffect(() => {
    $('.gallery').isotope({
      itemSelector: '.items'
    });
    const $gallery = $('.gallery').isotope({});
    $('.filtering').on('click', 'span', function () {
      const filterValue = $(this).attr('data-filter');
      $gallery.isotope({
        filter: filterValue
      });
    });
    $('.filtering').on('click', 'span', function () {
      $(this).addClass('active').siblings().removeClass('active');
    });
    setTimeout(function () {
      $('.filtering .active').click();
    }, 1500);

    // hover direction 
    // $(function () {
    //   $('.da-thumbs > li ').each(function () { $(this).hoverdir() })
    // })
  }, []);
  return <section id="pateintgallery" className="padding">
      <Container>
        <Row>
          <Col md={12} className="manage-spacing">
            <div className="title text-center pb-5">
              <h2 className="font-weight-600 m-0">workout  gallery</h2>
              <span className="hr-line mt-4 mb-4" />
              <p className="mb-4">Frameworks to provide a robust synopsis to reduce alliment.</p>
            </div>
            <div className="pointer nav nav-pills mb-4 mb-md-4 d-flex justify-content-center filtering">
              <span data-filter="*" className="nav-link active">All</span>
              <span className="nav-link" data-filter=".surgery">Surgery</span>
              <span className="nav-link" data-filter=".clinical">Clinical</span>
              <span className="nav-link" data-filter=".operations">Operations</span>
              <span className="nav-link" data-filter=".patients">Patients</span>
            </div>
            <ul className="da-thumbs gallery">

              {workoutGalleryData.map((item, idx) => <li className={`items ${item.categories.map(item => ' ' + item + ' ')}`} key={idx}>
                  <img src={item.image} alt="img" />
                  <div className="overlay">
                    <a href={item.image} className="text-center" data-fancybox="images">
                      <div className="search-icon"><i className="fa fa-search" /> </div>
                      <h4>{item.title}</h4>
                    </a>
                  </div>
                </li>)}

            </ul>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default GalleryShuffle;