import { toggleDocumentAttribute } from "@/utils";
import { useEffect } from "react";
import "@vendor/css/LineIcons.min.css";
import "./assets/css/line-awesome.min.css";
import "@vendor/css/cubeportfolio.min.css";
import "@vendor/css/jquery.fancybox.min.css";
import "@vendor/css/owl.carousel.min.css";
import "@vendor/css/revolution-settings.min.css";
import "./assets/css/style.css";
import "@vendor/js/extensions/revolution.extension.carousel.min.js";
import "@vendor/js/extensions/revolution.extension.kenburn.min.js";
import "@vendor/js/extensions/revolution.extension.slideanims.min.js";
import "@vendor/js/jquery.fancybox.min.js";
import "@vendor/js/owl.carousel.min.js";
import AboutSection from "./components/AboutSection";
import AnimatedCursor from "./components/AnimatedCursor";
import AppSection from "./components/AppSection";
import BackToTop from "./components/BackToTop";
import FoodGallery from "./components/FoodGallery";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Preloader from "./components/Preloader";
import TestimonialsSlider from "./components/TestimonialsSlider";
const FoodDelivery = function () {
  useEffect(() => {
    toggleDocumentAttribute('data-spy', 'scroll', 'body');
    toggleDocumentAttribute('data-target', '.navbar', 'body');
    toggleDocumentAttribute('data-offset', '90', 'body');
    return () => {
      toggleDocumentAttribute('data-spy', 'scroll', 'body', true);
      toggleDocumentAttribute('data-target', '.navbar', 'body', true);
      toggleDocumentAttribute('data-offset', '90', 'body', true);
    };
  }, []);
  return <>
      <Preloader />

      <Header />

      <Hero />

      <FoodGallery />

      <TestimonialsSlider />

      <AppSection />

      <AboutSection />

      <Footer />

      <AnimatedCursor />

      <BackToTop />
    </>;
};
export default FoodDelivery;