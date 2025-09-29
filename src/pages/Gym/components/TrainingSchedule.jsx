import { useEffect } from 'react';
import { trainingScheduleData } from './data';
import '@vendor/js/isotope.pkgd.min.js';
import { Col, Container, Row } from 'react-bootstrap';
const TrainingSchedule = () => {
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
  }, []);
  return <section className="padding">
      <Container>
        <Row>
          <Col sm={12}>
            <div className="title text-center pb-5">
              <h2 className="font-weight-600 m-0">Traininig Schedual</h2>
              <span className="hr-line mt-4 mb-4" />
              <p className="mb-4">Frameworks to provide a robust synopsis to reduce alliment.</p>
              <div className="filtering col-sm-12 text-center pt-2">
                <span data-filter="*" className="active ">MONDAY</span>
                <span data-filter=".tuesday">TUESDAY</span>
                <span data-filter=".wednesday">WEDNESSDAY</span>
                <span data-filter=".thursday">THURSDAY</span>
                <span data-filter=".friday">FRIDAY</span>
                <span data-filter=".saturday">SATURDAY</span>
              </div>
            </div>
          </Col>
          <div className="clearfix" />
          <div className="clearfix" />
          <div className="gallery text-center">

            {trainingScheduleData.map((item, idx) => <Col md={3} className={`items mb-4 ${item.days.map(day => ' ' + day + ' ')}`} key={idx}>
                <div className="item-img">
                  <div className="sechdual-img mb-2">
                    <img src={item.image} alt="img" />
                  </div>
                  <span className="sechdual-timing">{item.time}</span>
                  <div className="sechdual-category mt-3">
                    <h3>{item.module}</h3>
                    <h5 className="trainer-name mt-2">{item.trainer}</h5>
                  </div>
                </div>
              </Col>)}

          </div>
          <div className="clear-fix" />
        </Row>
      </Container>
    </section>;
};
export default TrainingSchedule;