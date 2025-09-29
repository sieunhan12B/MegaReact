import { Link } from "react-router-dom";
import { useEffect } from "react";
import logoWhiteSmall from "../assets/img/logo-white-small.png";
import logoImg from "../assets/img/logo.png";
import item1 from "../assets/img/item1.png";
import item5 from "../assets/img/item5.png";
import item6 from "../assets/img/item6.png";
import { Col, Collapse, Container, Navbar, Row } from "react-bootstrap";
const Header = () => {
  useEffect(() => {
    jQuery($ => {
      $(window).on('scroll', function () {
        const scrollTop = $(this).scrollTop();
        if (scrollTop && scrollTop > 260) {
          // Set position from top to add class
          $('.inner-header').addClass('header-appear');
        } else {
          $('.inner-header').removeClass('header-appear');
        }
      });
      $(".scroll").on("click", event => {
        event.preventDefault();
        const offset = $(this.hash).offset();
        $("html,body").animate({
          scrollTop: offset && offset.top - 50
        }, 100);
      });
      if ($("#sidemenu_toggle").length) {
        $("#sidemenu_toggle").on("click", function () {
          $(".side-menu").removeClass("side-menu-opacity");
          $(".pushwrap").toggleClass("active");
          $(".side-menu").addClass("side-menu-active"), $("#close_side_menu").fadeIn(700);
        }), $("#close_side_menu").on("click", function () {
          $(".side-menu").removeClass("side-menu-active"), $(this).fadeOut(200), $(".pushwrap").removeClass("active");
          setTimeout(function () {
            $(".side-menu").addClass("side-menu-opacity");
          }, 500);
        }), $(".side-nav .navbar-nav .nav-link").on("click", function () {
          $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
          setTimeout(function () {
            $(".side-menu").addClass("side-menu-opacity");
          }, 500);
        }), $("#btn_sideNavClose").on("click", function () {
          $(".side-menu").removeClass("side-menu-active"), $("#close_side_menu").fadeOut(200), $(".pushwrap").removeClass("active");
          setTimeout(function () {
            $(".side-menu").addClass("side-menu-opacity");
          }, 500);
        });
      }
      $('.minus').click(function () {
        const $input = $(this).parent().find('input');
        let count = parseInt($input.val() ?? '') - 1;
        count = count < 1 ? 1 : count;
        $input.val(count);
        $input.change();
        return false;
      });
      $('.plus').click(function () {
        const $input = $(this).parent().find('input');
        $input.val(parseInt($input.val() ?? '') + 1);
        $input.change();
        return false;
      });
      $('#checkout-btn').on('click', function () {
        $.notify("Checkout successful", "success");
      });
    });
    $('.side-menu').removeClass('hidden');
  }, []);
  return <header id="home" className="cursor-light">
      <div className="inner-header nav-icon">
        <div className="main-navigation">
          <Container>
            <Row>
              <Col xs={6} lg={3}>
                <Link className="navbar-brand link" to="/food-delivery">
                  <img src={logoImg} alt="logo" />
                </Link>
              </Col>
              <Col lg={6} className="simple-navbar d-none d-lg-flex align-items-center justify-content-center">
                <Navbar expand="lg">
                  <Collapse className="navbar-collapse">
                    <div className="navbar-nav ml-auto mr-auto">
                      <a className="nav-link scroll link" href="#gallery-sec">Browse Food</a>
                      <a className="nav-link scroll link" href="#app-sec">Download App</a>
                      <a className="nav-link scroll link" href="#about-sec">About Us</a>
                    </div>
                  </Collapse>
                </Navbar>
              </Col>
              <Col xs={6} lg={3} className="d-flex align-items-center justify-content-end">
                <ul className="user-links">
                  <li className="header-shop-cart"><Link to="" className="line-icon position-relative link"><i className="las la-shopping-bag" /><span className="badge rounded-circle">4</span></Link>
                    <div className="minicart link">
                      <div className="minicart-content">
                        <Row>
                          <div className="cart-img col-5">
                            <a href="#">
                              <img src={item1} />
                            </a>
                          </div>
                          <div className="cart-content col-6">
                            <h4>
                              <a href="#">Lamp Chops Handi</a>
                            </h4>
                            <div className="cart-price">
                              <span className="new">$229.9</span>
                              <span><del>$229.9</del></span>
                            </div>
                            <div className="number">
                              <span className="minus">-</span>
                              <input type="text" defaultValue={1} />
                              <span className="plus">+</span>
                            </div>
                            <div className="del-icon">
                              <a href="#">
                                <i className="far fa-trash-alt" />
                              </a>
                            </div>
                          </div>
                        </Row>
                        <Row>
                          <div className="cart-img col-5">
                            <a href="#">
                              <img src={item6} />
                            </a>
                          </div>
                          <div className="cart-content col-6">
                            <h4>
                              <a href="#">Double Stack Pizza</a>
                            </h4>
                            <div className="cart-price">
                              <span className="new">$229.9</span>
                              <span><del>$229.9</del></span>
                            </div>
                            <div className="number">
                              <span className="minus">-</span>
                              <input type="text" defaultValue={3} />
                              <span className="plus">+</span>
                            </div>
                            <div className="del-icon">
                              <a href="#">
                                <i className="far fa-trash-alt" />
                              </a>
                            </div>
                          </div>
                        </Row>
                        <Row>
                          <div className="cart-img col-5">
                            <a href="#">
                              <img src={item5} />
                            </a>
                          </div>
                          <div className="cart-content col-6">
                            <h4>
                              <a href="#">Double Stack Pizza</a>
                            </h4>
                            <div className="cart-price">
                              <span className="new">$229.9</span>
                              <span><del>$229.9</del></span>
                            </div>
                            <div className="number">
                              <span className="minus">-</span>
                              <input type="text" defaultValue={2} />
                              <span className="plus">+</span>
                            </div>
                            <div className="del-icon">
                              <a href="#">
                                <i className="far fa-trash-alt" />
                              </a>
                            </div>
                          </div>
                        </Row>
                      </div>
                      <ul className="ml-0">
                        <li>
                          <div className="total-price">

                            <span className="f-right">$239.9</span>
                          </div>
                        </li>
                        <li>
                          <div className="checkout-link">
                            <a href="#" className="main-btn rounded-pill" id="checkout-btn">Checkout</a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="user-menu-cart"><Link to="" className="fa-icon link"><i className="far fa-user" /><span><i className="las la-angle-down ml-1" /></span></Link>
                    <div className="menu-links link">
                      <ul>
                        <li>
                          <div className="overlay-link" />
                          <Link to="/food-delivery/login"><i className="lni lni-key" />Login</Link>
                        </li>
                        <li>
                          <div className="overlay-link" />
                          <Link to="/food-delivery/registration"><i className="lni lni-pointer-right" />Register</Link></li>
                        <li>
                          <div className="overlay-link" />
                          <Link to="/food-delivery/accounts"><i className="lni lni-user" />Account</Link></li>
                        <li>
                          <div className="overlay-link" />
                          <Link to="/"><i className="lni lni-lock" />Logout</Link></li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </Col>
            </Row>
          </Container>
        </div>

        <Link to="" className="sidemenu_btn link d-lg-none" id="sidemenu_toggle">
          <span />
          <span />
          <span />
        </Link>
      </div>

      <div className="side-menu hidden side-menu-opacity">
        <div className="bg-overlay" />
        <div className="inner-wrapper">
          <span className="btn-close" id="btn_sideNavClose"><i /><i /></span>
          <Container>
            <Row className="w-100 side-menu-inner-content">
              <Col xs={12} className="d-flex justify-content-center align-items-center">
                <Link to="/food-delivery" className="navbar-brand"><img src={logoWhiteSmall} alt="logo" /></Link>
              </Col>
              <Col xs={12} lg={8}>
                <nav className="side-nav w-100">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#gallery-sec">Browse Food</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#app-sec">Download App</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link scroll" href="#about-sec">About Us</a>
                    </li>
                  </ul>
                </nav>
              </Col>
              <Col xs={12} lg={4} className="d-flex align-items-center">
                <div className="side-footer text-white w-100">
                  <div className="menu-company-details">
                    <span>+1 631 123 4567</span>
                    <span>email@website.com</span>
                  </div>
                  <ul className="social-icons-simple">
                    <li><Link className="facebook-text-hvr" to=""><i className="fab fa-facebook-f" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-twitter" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-youtube" /> </Link> </li>
                    <li><Link className="instagram-text-hvr" to=""><i className="fab fa-instagram" /> </Link> </li>
                  </ul>
                  <p className="text-white">© {new Date().getFullYear()} MegaOne. Made With Love by Coderthemes</p>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      <Link id="close_side_menu" to="" />
    </header>;
};
export default Header;