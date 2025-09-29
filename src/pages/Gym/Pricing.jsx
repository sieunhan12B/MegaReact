import './assets/css/style.css';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Hero from './components/Hero';
import NavigationBar from './components/NavigationBar';
import PersonalTrainingSection from './components/PersonalTrainingSection';
import Preloader from './components/Preloader';
import PricingCards from './components/PricingCards';
const Pricing = () => {
  return <>
      <Preloader />

      <NavigationBar />

      <Hero title='MEMBERSHIP PLANS' breadcrumbTitle='Pricing' />

      <PricingCards />

      <PersonalTrainingSection />

      <Footer />

      <BackToTop />
    </>;
};
export default Pricing;