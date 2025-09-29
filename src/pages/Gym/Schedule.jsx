import './assets/css/style.css';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Hero from './components/Hero';
import NavigationBar from './components/NavigationBar';
import Preloader from './components/Preloader';
import TrainingSchedule from './components/TrainingSchedule';
const Schedule = () => {
  return <>
      <Preloader />

      <NavigationBar />

      <Hero title='TRAINING SCHEDULE' breadcrumbTitle='Tranings' />

      <TrainingSchedule />

      <Footer />

      <BackToTop />
    </>;
};
export default Schedule;