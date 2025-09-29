import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
const Hero = ({
  title,
  breadcrumbTitle
}) => {
  return <section id="ourblogs" className="blog-banner">
      <Container className="text-center text-md-right">
        <p className="font-weight-normal"><Link className="text-white" to="gym">Home</Link> / <span className="main-color">{breadcrumbTitle}</span></p>
        <h1>{title}</h1>
        <p>Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit <br /> vestibulum auctor nunc vitae diam eleifend.</p>
      </Container>
    </section>;
};
export default Hero;