import { toggleDocumentAttribute } from "@/utils";
import { useEffect } from "react";
import WOW from 'wow.js';
import "@vendor/css/LineIcons.min.css";
import "./assets/css/line-awesome.min.css";
import "@vendor/css/wow.css";
import "@vendor/css/jquery.fancybox.min.css";
import "@vendor/css/owl.carousel.min.css";
import "@vendor/css/cubeportfolio.min.css";
import "./assets/css/blog.css";
import "./assets/css/style.css";
import AgencyStats from './components/AgencyStats';
import BackToTop from './components/BackToTop';
import ColorDivider from './components/ColorDivider';
import Footer from './components/Footer';
import IndexAbout from './components/IndexAbout';
import IndexBlog from './components/IndexBlog';
import IndexContactUs from './components/IndexContactUs';
import IndexHero from './components/IndexHero';
import IndexPortfolio from './components/IndexPortfolio';
import IndexPortfolioSwiper from './components/IndexPortfolioSwiper';
import IndexSponsorSlider from './components/IndexSponsorSlider';
import IndexTeam from './components/IndexTeam';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
const CreativeStartup = () => {
  useEffect(() => {
    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: false,
      live: true
    }).init();
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    toggleDocumentAttribute('data-offset', '50', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '50', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <NavigationBar />

      <IndexHero />

      <IndexAbout />

      <AgencyStats />

      <IndexTeam />

      <IndexPortfolio />

      <IndexPortfolioSwiper />

      <IndexSponsorSlider />

      <IndexBlog />

      <IndexContactUs />

      <ColorDivider />

      <Footer />

      <BackToTop />
    </>;
};
export default CreativeStartup;