import { AboutParallax, ParallaxImages, ServicesParallax, VideoParallax } from './parallax-components';
import ApplyModel from './ApplyModel';
import Footer from './Footer';
import TestimonialsSwiper from './TestimonialsSwiper';
import ModelStats from './ModelStats';
const HomeContent = () => {
  return <div className="main-content">

      <ParallaxImages />

      <AboutParallax />

      <ServicesParallax />

      <VideoParallax />

      <AboutParallax />

      <ModelStats />

      <TestimonialsSwiper />

      <ApplyModel />

      <Footer />

    </div>;
};
export default HomeContent;