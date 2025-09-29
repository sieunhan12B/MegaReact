import { useEffect } from 'react';
import Gumshoe from "gumshoejs";
import logo from '../assets/img/logo.png';
import { Link } from 'react-router-dom';
const NavigationBar = () => {
  const initgumshoes = () => {
    if (document.querySelector("#nav a")) {
      new Gumshoe("#nav a", {
        offset: 150
      });
    }
  };
  useEffect(() => {
    initgumshoes();
    $("#sidemenu_toggle").on("click", function () {
      $(".site-nav").toggleClass("active");
    }), $(".site-nav li a").on("click", function () {
      $(".site-nav").removeClass("active");
    });
  }, []);
  return <header className="header-left">
      <Link className="logo" to="/personal">
        <h1 className="logo-text"><img src={logo} alt="logo" /></h1>
      </Link>
      <a href="" className="sidemenu_btn" id="sidemenu_toggle">
        <span />
        <span />
        <span />
      </a>
      <div className="site-nav">
        <ul className="site-main-menu alt-font" id="nav">
          <li>
            <a className="pt-trigger" data-animation={58} data-goto={1} href="#home">
              <i className="lni-home" />
              <span>Home</span>
            </a>
          </li>
          <li>
            <a className="pt-trigger" data-animation={59} data-goto={2} href="#about">
              <i className="lni-user" />
              <span>About</span>
            </a>
          </li>
          <li>
            <a className="pt-trigger" data-animation={61} data-goto={3} href="#services">
              <i className="lni-first-aid" />
              <span>Services</span></a>
          </li>
          <li>
            <a className="pt-trigger" data-animation={59} data-goto={4} href="#portfolio">
              <i className="lni-gallery" />
              <span>Portfolio</span>
            </a>
          </li>
          <li>
            <a className="pt-trigger" data-animation={58} data-goto={5} href="#clients">
              <i className="lni-emoji-smile" />
              <span>Client</span>
            </a>
          </li>
          <li>
            <a className="pt-trigger" data-animation={61} data-goto={6} href="#contact">
              <i className="lni-licencse" />
              <span>Contact</span>
            </a>
          </li>
        </ul>
      </div>
    </header>;
};
export default NavigationBar;