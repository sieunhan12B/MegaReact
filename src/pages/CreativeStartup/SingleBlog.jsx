import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import Preloader from './components/Preloader';
import NavigationBar from './components/NavigationBar';
import "@vendor/css/LineIcons.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/css/blog.css";
import "./assets/css/style.css";
import SingleBlogHero from './components/SingleBlogHero';
import SingleBlogView from './components/SingleBlogView';
import ColorDivider from './components/ColorDivider';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
const SingleBlog = () => {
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

      <NavigationBar />

      <SingleBlogHero />

      <SingleBlogView />

      <ColorDivider />

      <Footer />

      <BackToTop />
    </>;
};
export default SingleBlog;