import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import slide1 from '../assets/img/slider/8e0ec-slide1.png';
import sliderBanner from '../assets/img/slider/d5b54-slide1-banner.jpg';
import galaxyBg2 from '../assets/img/slider/galaxy_bg-2.png';
import SnowFlakes from './SnowFlakes';
const HeroSlider = () => {
  useEffect(() => {
    const countDownDate = new Date("Apr 29, 2020 15:37:25").getTime();
    const intervalInstance = setInterval(function () {
      const now = new Date().getTime();
      // Find the distance between now and the count down date
      const distance = countDownDate - now;

      // Time calculations for days, hours, minutes and seconds
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(distance % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
      const minutes = Math.floor(distance % (1000 * 60 * 60) / (1000 * 60));
      const seconds = Math.floor(distance % (1000 * 60) / 1000);
      if (days < 10) {
        $(".count_down_days").html("0" + days);
      }
      if (days <= 0) {
        $(".count_down_days").html("00");
      } else {
        $(".count_down_days").html(days.toString());
      }
      if (hours < 10) {
        $(".count_down_hours").html("0" + hours);
      }
      if (hours <= 0) {
        $(".count_down_hours").html("00");
      } else {
        $(".count_down_hours").html(hours.toString());
      }
      if (minutes < 10) {
        $(".count_down_min").html("0" + minutes);
      }
      if (minutes <= 0) {
        $(".count_down_min").html("00");
      } else {
        $(".count_down_min").html(minutes.toString());
      }
      if (seconds < 10) {
        $(".count_down_sec").html("0" + seconds);
      }
      if (seconds <= 0) {
        $(".count_down_sec").html("00");
      } else {
        $(".count_down_sec").html(seconds.toString());
      }
    }, 1000);
    return () => clearInterval(intervalInstance);
  }, []);
  return <div className="slider-sec" id="slider-sec">
      <div style={{
      backgroundImage: `url("${sliderBanner}")`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'fill'
    }} className='vh-100 d-flex flex-column justify-content-center align-items-center'>

        <SnowFlakes />

        <div className='container'>
          <Row className='justify-content-center flex-column align-items-center'>
            <Col xs={12} md={4}>
              <div className='d-flex align-items-center justify-space-between position-relative'>
                <h1 className="tp-caption tp-resizeme rs-parallaxlevel-1 position-absolute" style={{
                whiteSpace: 'nowrap',
                fontSize: 120,
                fontWeight: 700,
                color: 'rgb(255, 255, 255)',
                fontFamily: 'Poppins',
                letterSpacing: '-6px',
                visibility: 'inherit',
                transition: 'none 0s ease 0s',
                textAlign: 'center',
                borderWidth: 0,
                margin: 0,
                top: 15,
                left: -40,
                padding: 0,
                minHeight: 0,
                minWidth: 0,
                maxHeight: 'none',
                maxWidth: 'none',
                filter: 'blur(0px)',
                opacity: 1,
                transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
                transformOrigin: '50% 50% 0px'
              }}>
                  MegaOne.
                </h1>
                <img src={slide1} alt="" className='position-relative z-index-1' />
              </div>
              <img src={galaxyBg2} alt="" className='event-galaxy' style={{
              marginTop: `-60px`
            }} />
            </Col>
          </Row>
        </div>

        <div className='d-flex justify-content-around w-100'>
          <div className='d-flex justify-content-between' style={{
          gap: 20
        }}>
            <div className="d-xl-flex flex-column d-none ">
              <p style={{
              zIndex: 26,
              whiteSpace: 'normal',
              fontSize: 16,
              fontWeight: 300,
              color: 'rgb(255, 255, 255)',
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              letterSpacing: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px'
            }}>Days</p>
              <h3 style={{
              zIndex: 18,
              whiteSpace: 'normal',
              fontSize: 80,
              fontWeight: 700,
              color: 'rgb(255, 255, 255)',
              letterSpacing: 2,
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
              borderWidth: 0
            }}>00</h3>
            </div>
            <div className="d-xl-flex flex-column d-none">
              <span style={{
              zIndex: 27,
              whiteSpace: 'normal',
              fontSize: 16,
              fontWeight: 300,
              color: 'rgb(255, 255, 255)',
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              letterSpacing: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
              borderWidth: 0
            }}>Hours</span>
              <h3 style={{
              zIndex: 22,
              whiteSpace: 'normal',
              fontSize: 45,
              fontWeight: 700,
              color: 'rgb(255, 255, 255)',
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              letterSpacing: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
              borderWidth: 0
            }}>00</h3>
            </div>
            <div className="d-xl-flex flex-column d-none">
              <span style={{
              zIndex: 27,
              whiteSpace: 'normal',
              fontSize: 16,
              fontWeight: 300,
              color: 'rgb(255, 255, 255)',
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              letterSpacing: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
              borderWidth: 0
            }}>Minutes</span>
              <h3 style={{
              zIndex: 22,
              whiteSpace: 'normal',
              fontSize: 45,
              fontWeight: 700,
              color: 'rgb(255, 255, 255)',
              fontFamily: '"Open Sans", sans-serif',
              cursor: 'pointer',
              textDecoration: 'none',
              visibility: 'inherit',
              transition: 'none 0s ease 0s',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              letterSpacing: 0,
              minHeight: 0,
              minWidth: 0,
              maxHeight: 'none',
              maxWidth: 'none',
              filter: 'blur(0px)',
              opacity: 1,
              transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
              transformOrigin: '50% 50% 0px',
              boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
              borderWidth: 0
            }}>00</h3>
            </div>
          </div>
          <h2 style={{
          zIndex: 19,
          whiteSpace: 'nowrap',
          fontSize: 45,
          fontWeight: 700,
          color: 'rgb(255, 255, 255)',
          letterSpacing: '-1px',
          fontFamily: 'Montserrat, sans-serif',
          cursor: 'pointer',
          textDecoration: 'none',
          visibility: 'inherit',
          transition: 'none 0s ease 0s',
          textAlign: 'center',
          margin: 0,
          padding: 0,
          minHeight: 0,
          minWidth: 0,
          maxHeight: 'none',
          maxWidth: 'none',
          filter: 'blur(0px)',
          opacity: 1,
          transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
          transformOrigin: '50% 50% 0px',
          boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px'
        }}>
            Be Part of an Exciting
            <br />
            Gala Event
          </h2>
          <h6 style={{
          zIndex: 20,
          minWidth: 248,
          maxWidth: 248,
          whiteSpace: 'normal',
          fontSize: 13,
          fontWeight: 300,
          color: 'rgb(255, 255, 255)',
          fontFamily: 'Montserrat, sans-serif',
          cursor: 'pointer',
          textDecoration: 'none',
          visibility: 'inherit',
          transition: 'none 0s ease 0s',
          textAlign: 'center',
          margin: 0,
          padding: 0,
          letterSpacing: 0,
          minHeight: 0,
          maxHeight: 'none',
          filter: 'blur(0px)',
          opacity: 1,
          transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
          transformOrigin: '50% 50% 0px',
          boxShadow: 'rgb(153, 153, 153) 0px 0px 0px 0px',
          borderWidth: 0
        }} className='d-xl-inline d-none'>
            Donec quis nunc mollis, tincidunt vel, pellentesque arcu. Nam nec tristique ex, vitae posuere
            enim.
          </h6>
        </div>
      </div>
      <a className="navigate-arrow" href="#about-sec">
        <i className="fas fa-chevron-down" />
      </a>
    </div>;
};
export default HeroSlider;