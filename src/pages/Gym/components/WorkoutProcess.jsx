import { Container, Row } from "react-bootstrap";
const WorkoutProcess = () => {
  return <section id="our-process" className="padding bg-white">
      <Container>
        <Row>
          <h2 className="d-none">sss</h2>
          <ul className="process-wrapp">
            <li className="darkcolor wow fadeIn" data-wow-delay="300ms">
              <span className="pro-step bottom20"><i className="fa fa-dumbbell" /></span>
              <p className="services-heading fontbold bottom10">PROGRESSION</p>
              <div className="services-line" />
              <p className="para-color">Keep away from people who try to belittle your ambitions. Small people always do that but
                the really great.</p>
            </li>
            <li className="darkcolor wow fadeIn" data-wow-delay="400ms">
              <span className="pro-step bottom20"><i className="fas fa-swimmer" /></span>
              <p className="services-heading fontbold bottom10">WORKOUT</p>
              <div className="services-line" />
              <p className="para-color">Keep away from people who try to belittle your ambitions. Small people always do that but
                the really great.</p>
            </li>
            <li className="darkcolor wow fadeIn" data-wow-delay="500ms">
              <span className="pro-step bottom20"><i className="fab fa-galactic-republic" /></span>
              <p className="services-heading fontbold bottom10">NUTRITIONS</p>
              <div className="services-line" />
              <p className="para-color">Keep away from people who try to belittle your ambitions. Small people always do that but
                the really great.</p>
            </li>
          </ul>
        </Row>
      </Container>
    </section>;
};
export default WorkoutProcess;