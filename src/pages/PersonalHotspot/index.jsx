import { toggleDocumentAttribute } from '@/utils';
import { useEffect } from 'react';
import Preloader from './components/Preloader';
import TopNavbar from './components/TopNavbar';
import Footer from './components/Footer';
import PagePiling from './components/PagePiling';
import "@vendor/css/LineIcons.min.css";
import './assets/css/line-awesome.min.css';
import "./assets/css/style.css";
const PersonalHotspot = () => {
  useEffect(() => {
    const loc = window.location.href,
      index = loc.indexOf('#');
    if (index > 0) {
      window.location.href = loc.substring(0, index);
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

      <TopNavbar />

      <PagePiling />

      <Footer />
    </>;
};
export default PersonalHotspot;