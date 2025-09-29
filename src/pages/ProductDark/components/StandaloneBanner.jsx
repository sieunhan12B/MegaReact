import { Container } from 'react-bootstrap';
import logoOrange from '../assets/img/logo-orange.png';
import { Link } from 'react-router-dom';
const StandaloneBanner = () => {
  return <section className="page-title">
      <div className="bg-overlay bg-black opacity-5" />
      <Container>
        <Link to="/product-dark" title="Logo" className="logo position-relative">
          <img src={logoOrange} alt="logo" className="logo-white" />
        </Link>
        <h2 className="hide-cursor">StandAlone Page</h2>
        <ul className="page-breadcrumb link">
          <li><Link to="/product-dark"><span className="icon fas fa-home" />Home</Link></li>
          <li>StandAlone</li>
        </ul>
      </Container>
    </section>;
};
export default StandaloneBanner;