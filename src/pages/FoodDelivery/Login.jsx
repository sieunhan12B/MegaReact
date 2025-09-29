import Preloader from './components/Preloader';
import loginBlock from "./assets/img/login-half-block.jpg";
import logoImg from "./assets/img/logo.png";
import "./assets/css/style.css";
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const Login = () => {
  return <>
      <Preloader />

      <section className="p-lg-0 login-sec">
        <Container fluid>
          <Row>
            <Col xs={12} lg={6} className="order-2 position-relative d-flex align-items-center bg-1">
              <div className="login-content text-center text-lg-left">

                <div className="float-middle-logo">
                  <Link className="navbar-brand link" to="/food-delivery">
                    <img src={logoImg} alt="logo" />
                  </Link>
                </div>

                <div className="title d-inline-block mb-4">
                  <h6 className="mb-3 sub-heading">Lorem ipsum dolor sit amet</h6>
                  <h3 className="mb-3 heading">Get more things, done with Loggin platform.</h3>
                  <p className="text">Access to the most powerfull tool in the entire design and web industry.</p>
                </div>

                <form>
                  <input className="form-control" type="text" name="username" placeholder="E-mail Address" required />
                  <input className="form-control" type="password" name="password" placeholder="Password" required />
                  <div className="form-button">
                    <button id="submit" type="submit" className="btn btn-large rounded-pill main-btn">Login</button> <Link to="/food-delivery/registration" className="text">Not Registered Yet?</Link>
                  </div>
                </form>
              </div>

              <div className="bottom-mini-nav">
                <Row className="no-gutters">
                  <Col xs={12} className="simple-navbar d-flex align-items-center justify-content-start">
                    <nav className="navbar">
                      <Link className="nav-link link" to="/food-delivery/restaurant-listing">Browse Food</Link>
                      <Link className="nav-link link" to="/food-delivery">Download App</Link>
                      <Link className="nav-link link" to="/food-delivery#about-sec">About Us</Link>
                    </nav>
                  </Col>
                </Row>
              </div>

            </Col>
            <Col xs={12} lg={6} className="order-1 p-0 login-side-background" style={{
            backgroundImage: `url(${loginBlock})`
          }}>

            </Col>
          </Row>
        </Container>
      </section>

    </>;
};
export default Login;