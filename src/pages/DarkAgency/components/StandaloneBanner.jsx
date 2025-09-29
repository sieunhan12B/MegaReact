import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const StandaloneBanner = () => {
  return <section className="page-title">
      <div className="bg-overlay bg-black opacity-7" />
      <Container>
        <h2 className="hide-cursor">StandAlone Page</h2>
        <ul className="page-breadcrumb link">
          <li><Link to="/dark-agency"><span className="icon fas fa-home" />Home</Link></li>
          <li>StandAlone</li>
        </ul>
      </Container>
    </section>;
};
export default StandaloneBanner;