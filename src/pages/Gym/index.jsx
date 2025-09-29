import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import WOW from 'wow.js';
import './assets/css/style.css';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import HeroRevolution from './components/HeroRevolution';
import WorkoutProcess from './components/WorkoutProcess';
import ProjectStats from './components/ProjectStats';
import OurBlogs from './components/OurBlogs';
import OurTeam from './components/OurTeam';
import TestimonialSlider from './components/TestimonialSlider';
import PersonalTrainingSection from './components/PersonalTrainingSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
const Gym = () => {
  useEffect(() => {
    const width = $(window).width();
    if (width && width > 767) {
      new WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 0,
        mobile: false,
        live: true
      }).init();
    }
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

      <NavigationBar />

      <HeroRevolution />

      <WorkoutProcess />

      <ProjectStats />

      <OurBlogs />

      <OurTeam />

      <TestimonialSlider />

      <PersonalTrainingSection />

      <Footer />

      <BackToTop />
    </>;
};
export default Gym;