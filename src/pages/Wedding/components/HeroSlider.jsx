import { useEffect } from 'react';
import slider1Img from '../assets/img/slider1.jpg';
import SnowFlakes from './SnowFlakes';
const HeroSlider = () => {
  useEffect(() => {
    $('.head-sec .slider-social').mouseenter(function () {
      $('.head-sec ~ .aimated-cursor').removeClass('magic');
    });
    $('.head-sec .slider-social').mouseleave(function () {
      $('.head-sec ~ .aimated-cursor').addClass('magic');
    });
    $('.slider-sec .slider-social').mouseenter(function () {
      $('.slider-sec ~ .aimated-cursor').removeClass('magic');
    });
    $('.slider-sec .slider-social').mouseleave(function () {
      $('.slider-sec ~ .aimated-cursor').addClass('magic');
    });
  }, []);
  return <div className="slider-sec cursor-light" id="slider-sec">
      <div id="rev_slider_1_1_wrapper" className="rev_slider_wrapper fullscreen-container" style={{
      background: 'rgba(255,255,255,0)',
      padding: 0
    }}>

        <SnowFlakes />

        <div id="rev_slider_1_1" className="rev_slider fullscreenbanner min-vh-100 position-relative" style={{
        overflow: 'hidden'
      }}>

          <img src={slider1Img} className="rev-slidebg min-vw-100 vh-100 w-100" alt="slider-image" style={{
          objectFit: 'cover'
        }} />
          <div className="slider-overlay" />

          <div className='position-absolute' style={{
          top: '40%',
          left: '40%'
        }}>
            <div className="text-center tp-caption tp-resizeme rs-parallaxlevel-1" id="slide-2-layer-1" style={{
            zIndex: 5,
            marginBottom: 44,
            whiteSpace: 'nowrap',
            letterSpacing: '2.5px',
            fontSize: 16,
            fontWeight: 500,
            color: '#eaeaef',
            fontFamily: '"Montserrat", sans-serif',
            textTransform: 'uppercase'
          }}>Happy Wedding</div>
            <div className="tp-caption tp-resizeme rs-parallaxlevel-3" id="slide-2-layer-2" style={{
            zIndex: 6,
            whiteSpace: 'nowrap',
            fontSize: 72,
            fontWeight: 500,
            color: '#ffffff',
            letterSpacing: 0,
            fontFamily: '"Dancing Script", cursive'
          }}>Isabella &amp; Alex</div>
            <div className="text-center tp-caption tp-resizeme rs-parallaxlevel-2" id="slide-2-layer-3" style={{
            zIndex: 7,
            marginTop: 44,
            whiteSpace: 'nowrap',
            fontSize: 18,
            fontWeight: 400,
            color: '#eaeaef',
            fontFamily: '"Montserrat", sans-serif',
            letterSpacing: 1,
            textTransform: 'uppercase'
          }}> We Are Getting Married</div>
          </div>

        </div>

        <div className="slider-icons">
          <ul className="slider-social social-icons">
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-facebook-f" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="fab fa-youtube" /> </a></li>
            <li className="animated-wrap"><a className="animated-element" href=""><i className="lab la-instagram" /> </a></li>
          </ul>
        </div>

        <a className="navigate-arrow" href="#about-sec">
          <i className="fas fa-chevron-down" />
        </a>
      </div>
    </div>;
};
export default HeroSlider;