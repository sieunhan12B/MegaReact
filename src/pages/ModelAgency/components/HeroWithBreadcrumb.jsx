import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
const HeroWithBreadcrumb = ({
  title,
  className
}) => {
  return <section id={className} className={`${className} banner-sec text-center text-lg-left`}>
      <Container>
        <Row>
          <Col xs={12}>
            <div className="banner-content">
              <h4 className="banner-heading">{title}</h4>
              <div className="crumbs">
                <nav aria-label="breadcrumb" className="breadcrumb-items">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/model-agency"><i className="las la-home" /> Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/model-agency/about">{title}</Link></li>
                  </ol>
                </nav>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default HeroWithBreadcrumb;