import { Container } from "react-bootstrap";
const Footer = () => {
  return <footer className="no-gutters">
      <Container>
        <div className="social-icons">
          <ul>
            <li><a className="icon-hover wow fadeInUp" data-wow-delay="400ms" href=""><i className="fab fa-facebook-f" /></a></li>
            <li><a className="icon-hover wow fadeInDown" data-wow-delay="400ms" href=""><i className="fab fa-twitter" /></a></li>
            <li><a className="icon-hover wow fadeInUp" data-wow-delay="400ms" href=""><i className="fab fa-google-plus-g" /></a></li>
            <li><a className="icon-hover wow fadeInDown" data-wow-delay="400ms" href=""><i className="fab fa-linkedin-in" /></a></li>
            <li><a className="icon-hover wow fadeInUp" data-wow-delay="400ms" href=""><i className="fab fa-instagram" /></a></li>
            <li><a className="icon-hover wow fadeInDown" data-wow-delay="400ms" href=""><i className="far fa-envelope" /></a></li>
          </ul>
        </div>
        <p className="text-center wow fadeInUp" data-wow-delay="400ms">© {new Date().getFullYear()} MegaOne. made with love by Coderthemes</p>
      </Container>
    </footer>;
};
export default Footer;