import { useEffect } from 'react';
import slide2ModalImg from '../assets/img/model-windows/slide2-model-image.jpg';
import posterImg from '../assets/img/model-windows/poster.jpg';
import gallery1 from '../assets/img/model-windows/gallary-1.jpg';
import gallery2 from '../assets/img/model-windows/gallary-2.jpg';
import gallery3 from '../assets/img/model-windows/gallary-3.jpg';
import gallery4 from '../assets/img/model-windows/gallary-4.jpg';
import gallery5 from '../assets/img/model-windows/gallary-5.jpg';
import { Col, Container, Row } from 'react-bootstrap';
const Modals = () => {
  const nextWindow = x => {
    $('.body').addClass('body-overlay');
    $(".modal-window").removeClass("modal-view");
    $(".loader").addClass('load');
    setTimeout(function () {
      $(".loader").fadeOut(800);
    }, 1000);
    setTimeout(function () {
      $("#" + x).addClass("modal-view").fadeIn(800);
    }, 800);
    setTimeout(function () {
      $(".loader").removeClass('load');
    }, 800);
  };
  const prevWindow = x => {
    $('.body').addClass('body-overlay');
    $(".modal-window").removeClass("modal-view");
    $(".loader").addClass('load');
    setTimeout(function () {
      $(".loader").fadeOut(800);
    }, 1000);
    setTimeout(function () {
      $("#" + x).addClass("modal-view").fadeIn(800);
    }, 800);
    setTimeout(function () {
      $(".loader").removeClass('load');
    }, 800);
  };
  useEffect(() => {
    $('#data-modal').on('click', '.close-modal', function () {
      $(".modal-window").removeClass("modal-view");
      $('body').removeClass('show-modal');
      $('.body').removeClass('body-overlay');
      const owl = $('#sync1');
      owl.trigger('play.owl.autoplay');
    });
    $('#data-modal').on('click', '.modal-window', function (event) {
      const x = event.target.className;
      const v = x.split(" ");
      const c = v[0];
      if (c == "modal-window") {
        $(".modal-window").removeClass("modal-view");
        $('.body').removeClass('body-overlay');
        $('body').removeClass('show-modal');
        const owl = $('#sync1');
        owl.trigger('play.owl.autoplay');
      }
    });
  }, []);
  return <div id="data-modal">
      <div className="modal-window" id="morphic-window1">
        <div className="modal-body">
          <header>
            <span className="close-modal"><i /><i /></span>
          </header>
          <div className="morphic-body">
            <Container>
              <Row className="main-morphic-body">
                <Col xs={12} className="morphic-title">
                  <h3 className="text-center">Model Photoshoot</h3>
                  <p className="text-center">Gallery/Fashion</p>
                </Col>
                <Col xs={12} className="morphic-img">
                  <Row>
                    <Col md={2} className=" d-none d-md-block left-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => prevWindow('morphic-window6')}><i className="fa fa-angle-left" /></a>
                    </Col>
                    <Col xs={12} md={8}>
                      <img alt="image" src={slide2ModalImg} />
                    </Col>
                    <Col md={2} className="d-none d-md-block right-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => nextWindow('morphic-window2')}><i className="fa fa-angle-right" /></a>
                    </Col>
                  </Row>
                </Col>
                <Col xs={12} md={8} className="morphic-detail offset-md-2">
                  <h4 className="text-center">About The Project</h4>
                  <p className="text-center">Duis mollis mi ut sollicitudin venenatis. Donec fermentum convallis arcu
                    ut tempus. accumsan sit amet enim.</p>
                </Col>
                <Col xs={12} md={8} className="morphic-info offset-md-2">
                  <Row>
                    <div className="col-12 col-md-4 info text-center text-md-left"><span>Date:</span>28 Nov 2019</div>
                    <div className="col-12 col-md-4 info text-center"><span>Client:</span>Mike Douglas</div>
                    <div className="col-12 col-md-4 info text-center text-md-right"><span>Category:</span>Fashion</div>
                  </Row>
                </Col>
                <Col xs={12} className="launch-btn text-center">
                  <a href="" className="btn black-btn">LAUNCH PROJECT</a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
      <div className="modal-window" id="morphic-window2">
        <div className="modal-body">
          <header>
            <span className="close-modal"><i /><i /></span>
          </header>
          <div className="morphic-body">
            <Container>
              <Row className="main-morphic-body">
                <Col xs={12} className="morphic-title">
                  <h3 className="text-center">Crocodile</h3>
                  <p className="text-center">Gallery/Fashion</p>
                </Col>
                <Col xs={12} className="morphic-img">
                  <Row>
                    <Col md={2} className="d-none d-md-block  left-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => prevWindow('morphic-window1')}><i className="fa fa-angle-left" /></a>
                    </Col>
                    <Col xs={12} md={8}>
                      <video src="portfolio-column/video/fashion.mp4" controls style={{
                      width: '100%',
                      height: '100%'
                    }} poster={posterImg}>
                      </video></Col>
                    <Col md={2} className="d-none d-md-block right-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => nextWindow('morphic-window3')}><i className="fa fa-angle-right" /></a>
                    </Col>
                  </Row>
                </Col>
                <Col xs={12} md={8} className="morphic-detail offset-md-2">
                  <h4 className="text-center">About The Project</h4>
                  <p className="text-center">Duis mollis mi ut sollicitudin venenatis. Donec fermentum convallis arcu
                    ut tempus. accumsan sit amet enim.</p>
                </Col>
                <Col xs={12} md={8} className="morphic-info offset-md-2">
                  <Row>
                    <div className="col-12 col-md-4 info text-center text-md-left"><span>Date:</span>28 Nov 2019</div>
                    <div className="col-12 col-md-4 info text-center"><span>Client:</span>Mike Douglas</div>
                    <div className="col-12 col-md-4 info text-center text-md-right"><span>Category:</span>Fashion</div>
                  </Row>
                </Col>
                <Col xs={12} className="launch-btn text-center">
                  <a href="" className="btn black-btn">LAUNCH PROJECT</a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
      <div className="modal-window" id="morphic-window3">
        <div className="modal-body">
          <header>
            <span className="close-modal"><i /><i /></span>
          </header>
          <div className="morphic-body">
            <Container>
              <Row className="main-morphic-body">
                <Col xs={12} className="morphic-title">
                  <h3 className="text-center">Pine Apple</h3>
                  <p className="text-center">Gallery/Fashion</p>
                </Col>
                <Col xs={12} className="morphic-img">
                  <Row>
                    <Col md={2} className="d-none d-md-block  left-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => prevWindow('morphic-window2')}><i className="fa fa-angle-left" /></a>
                    </Col>
                    <Col xs={12} md={8}>
                      <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
                        <ol className="carousel-indicators">
                          <li data-target="#carouselExampleIndicators" data-slide-to={0} className="active" />
                          <li data-target="#carouselExampleIndicators" data-slide-to={1} />
                          <li data-target="#carouselExampleIndicators" data-slide-to={2} />
                        </ol>
                        <div className="carousel-inner">
                          <div className="carousel-item active">
                            <img alt="image" src={gallery1} className="d-block w-100" />
                          </div>
                          <div className="carousel-item">
                            <img alt="image" src={gallery2} className="d-block w-100" />
                          </div>
                          <div className="carousel-item">
                            <img alt="image" src={gallery3} className="d-block w-100" />
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={2} className="d-none d-md-block right-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => nextWindow('morphic-window4')}><i className="fa fa-angle-right" /></a>
                    </Col>
                  </Row>
                </Col>
                <Col xs={12} md={8} className="morphic-detail offset-md-2">
                  <h4 className="text-center">About The Project</h4>
                  <p className="text-center">Duis mollis mi ut sollicitudin venenatis. Donec fermentum convallis arcu
                    ut tempus. accumsan sit amet enim.</p>
                </Col>
                <Col xs={12} md={8} className="morphic-info offset-md-2">
                  <Row>
                    <div className="col-12 col-md-4 info text-center text-md-left"><span>Date:</span>28 Nov 2019</div>
                    <div className="col-12 col-md-4 info text-center"><span>Client:</span>Mike Douglas</div>
                    <div className="col-12 col-md-4 info text-center text-md-right"><span>Category:</span>Fashion</div>
                  </Row>
                </Col>
                <Col xs={12} className="launch-btn text-center">
                  <a href="" className="btn black-btn">LAUNCH PROJECT</a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
      <div className="modal-window" id="morphic-window4">
        <div className="modal-body">
          <header>
            <span className="close-modal"><i /><i /></span>
          </header>
          <div className="morphic-body">
            <Container>
              <Row className="main-morphic-body">
                <Col xs={12} className="morphic-title">
                  <h3 className="text-center">Study Tour</h3>
                  <p className="text-center">Gallery/Fashion</p>
                </Col>
                <Col xs={12} className="morphic-img">
                  <Row>
                    <Col md={2} className="d-none d-md-block  left-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => prevWindow('morphic-window3')}><i className="fa fa-angle-left" /></a>
                    </Col>
                    <Col xs={12} md={8}>
                      <img alt="image" src={gallery4} />
                    </Col>
                    <Col md={2} className="d-none d-md-block right-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => nextWindow('morphic-window5')}><i className="fa fa-angle-right" /></a>
                    </Col>
                  </Row>
                </Col>
                <Col xs={12} md={8} className="morphic-detail offset-md-2">
                  <h4 className="text-center">About The Project</h4>
                  <p className="text-center">Duis mollis mi ut sollicitudin venenatis. Donec fermentum convallis arcu
                    ut tempus. accumsan sit amet enim.</p>
                </Col>
                <Col xs={12} md={8} className="morphic-info offset-md-2">
                  <Row>
                    <div className="col-12 col-md-4 info text-center text-md-left"><span>Date:</span>28 Nov 2019</div>
                    <div className="col-12 col-md-4 info text-center"><span>Client:</span>Mike Douglas</div>
                    <div className="col-12 col-md-4 info text-center text-md-right"><span>Category:</span>Fashion</div>
                  </Row>
                </Col>
                <Col xs={12} className="launch-btn text-center">
                  <a href="" className="btn black-btn">LAUNCH PROJECT</a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
      <div className="modal-window" id="morphic-window5">
        <div className="modal-body">
          <header>
            <span className="close-modal"><i /><i /></span>
          </header>
          <div className="morphic-body">
            <Container>
              <Row className="main-morphic-body">
                <Col xs={12} className="morphic-title">
                  <h3 className="text-center">Academic</h3>
                  <p className="text-center">Gallery/Fashion</p>
                </Col>
                <Col xs={12} className="morphic-img">
                  <Row>
                    <Col md={2} className="d-none d-md-block  left-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => prevWindow('morphic-window4')}><i className="fa fa-angle-left" /></a>
                    </Col>
                    <Col xs={12} md={8}>
                      <img alt="image" src={gallery5} />
                    </Col>
                    <Col md={2} className="d-none d-md-block right-arrow-sec text-center mt-auto mb-auto">
                      <a className="d-flex justify-content-center" onClick={() => nextWindow('morphic-window1')}><i className="fa fa-angle-right" /></a>
                    </Col>
                  </Row>
                </Col>
                <Col xs={12} md={8} className="morphic-detail offset-md-2">
                  <h4 className="text-center">About The Project</h4>
                  <p className="text-center">Duis mollis mi ut sollicitudin venenatis. Donec fermentum convallis arcu
                    ut tempus. accumsan sit amet enim.</p>
                </Col>
                <Col xs={12} md={8} className="morphic-info offset-md-2">
                  <Row>
                    <div className="col-12 col-md-4 info text-center text-md-left"><span>Date:</span>28 Nov 2019</div>
                    <div className="col-12 col-md-4 info text-center"><span>Client:</span>Mike Douglas</div>
                    <div className="col-12 col-md-4 info text-center text-md-right"><span>Category:</span>Fashion</div>
                  </Row>
                </Col>
                <Col xs={12} className="launch-btn text-center">
                  <a href="#" className="btn l-btn rounded-pill">LAUNCH PROJECT</a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
    </div>;
};
export default Modals;