import slider2 from '../assets/img/slider2.jpg';
const HeroSlider = () => {
  return <div id="rev-slider" className="rev-slider">

      <div id="rev_slider_1_1_wrapper" className="rev_slider_wrapper fullscreen-container" style={{
      background: 'rgba(255,255,255,0)',
      padding: 0
    }}>
        <div id="rev_slider_1_5" className="rev_slider fullscreenbanner">
          <ul>

            <li>

              <img src={slider2} />
              <div className="slider-overlay" />


              <div className="tp-caption tp-resizeme" id="slide-2-layer-1" style={{
              zIndex: 5,
              whiteSpace: 'nowrap',
              fontSize: 16,
              lineHeight: 22,
              fontWeight: 500,
              color: '#FFFFFF',
              fontFamily: '"Roboto", sans-serif'
            }}>The Most latest </div>

              <div className="tp-caption tp-resizeme" id="slide-2-layer-2" style={{
              zIndex: 6,
              whiteSpace: 'nowrap',
              fontSize: 50,
              lineHeight: 16,
              fontWeight: 600,
              color: '#FFFFFF',
              letterSpacing: 0,
              fontFamily: '"Oswald", sans-serif',
              textTransform: 'uppercase'
            }}>RISE AS ONE</div>

              <div className="tp-caption tp-resizeme" id="slide-2-layer-3" style={{
              zIndex: 7,
              whiteSpace: 'nowrap',
              fontSize: 18,
              lineHeight: 22,
              fontWeight: 400,
              color: '#FFFFFF',
              letterSpacing: 0,
              fontFamily: '"Roboto", sans-serif'
            }}>Join Us For The Better Football</div>
              <div className="tp-caption tp-resizeme" id="slide-2-layer-4" style={{
              zIndex: 11,
              minWidth: 960,
              maxWidth: 960,
              whiteSpace: 'nowrap',
              fontSize: 12,
              lineHeight: 22,
              fontWeight: 600,
              color: '#ffffff',
              letterSpacing: 0,
              fontFamily: '"Roboto", sans-serif'
            }}><a href="#about" className="btn scroll white-tran-blue-btn  mr-3"> BOOK NOW</a> <a href="#contact" className="btn scroll white-blue-btn">WATCH MATCH</a>
              </div>
            </li>


          </ul>
          <div className="tp-bannertimer tp-bottom" style={{
          visibility: 'hidden'
        }} />
        </div>
      </div>

    </div>;
};
export default HeroSlider;