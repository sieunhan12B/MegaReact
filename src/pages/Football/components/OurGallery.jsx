import { useEffect } from 'react';
import galleryImg from '../assets/img/gallary.jpg';
import gallery1 from '../assets/img/gallary1.jpg';
import gallery2 from '../assets/img/gallary2.jpg';
import gallery3 from '../assets/img/gallary3.jpg';
import gallery4 from '../assets/img/gallary4.jpg';
import gallery5 from '../assets/img/gallary5.jpg';
import gallery6 from '../assets/img/gallary6.jpg';
import gallery7 from '../assets/img/gallary7.jpg';
import gallery8 from '../assets/img/gallary8.jpg';
import gallery9 from '../assets/img/gallary9.jpg';
import '@vendor/css/cubeportfolio.min.css';
import '@vendor/js/jquery.cubeportfolio.min.js';
const OurGallery = () => {
  useEffect(() => {
    $('#js-grid-mosaic-flat').cubeportfolio({
      filters: '#js-filters-mosaic-flat',
      layoutMode: 'mosaic',
      sortByDimension: true,
      mediaQueries: [{
        width: 1500,
        cols: 6
      }, {
        width: 1100,
        cols: 4
      }, {
        width: 800,
        cols: 3
      }, {
        width: 480,
        cols: 1,
        options: {
          gapHorizontal: 15,
          gapVertical: 15
        }
      }],
      defaultFilter: '*',
      animationType: 'fadeOutTop',
      gapHorizontal: 10,
      gapVertical: 10,
      gridAdjustment: 'responsive',
      caption: 'zoom',
      // lightbox
      lightboxDelegate: '.cbp-lightbox',
      lightboxGallery: true,
      lightboxTitleSrc: 'data-title'
    });
  }, []);
  return <div id="portfolio" className="cube-portfolio1 text-center no-transition">

      <div className="heading-area mx-570 pb-lg-5">
        <h6 className="sub-title main-color">Your Amazing Memories &amp; Tours</h6>
        <h1 className="title">OUR GALLERY</h1>
        <p className="paragraph">There are many variations of passages of Lorem Ipsum available be the majority have suffered alteration in some form.

        </p><div id="js-filters-mosaic-flat" className="cbp-l-filters-button">
          <div data-filter="*" className="cbp-filter-item-active cbp-filter-item">All</div>
          <span className="text-blue">/</span>
          <div data-filter=".players" className="cbp-filter-item">Players</div>
          <span className="text-blue"> / </span>
          <div data-filter=".Training" className="cbp-filter-item">Training</div>
          <span className="text-blue"> / </span>
          <div data-filter=".Achievement" className="cbp-filter-item">Achievement</div>
          <span className="text-blue"> / </span>
          <div data-filter=".Matches" className="cbp-filter-item">Matches</div>
        </div>
      </div>

      <div id="js-grid-mosaic-flat" className="cbp cbp-l-grid-mosaic-flat">
        <div className="cbp-item Achievement">
          <a href={gallery3} className="cbp-caption cbp-lightbox" data-title="Easy Note<br>by Cosmin Capitanu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery3} />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">FIFA Champion</div>
                  <div className="cbp-l-caption-desc">by Cosmin Capitanu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Training">
          <a href={gallery4} className="cbp-caption cbp-lightbox" data-title="The Gang Blue<br>by Cosmin Capitanu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery4} alt="Practice Session" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Practice Session</div>
                  <div className="cbp-l-caption-desc">by Cosmin Capitanu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Matches">
          <a href={gallery5} className="cbp-caption cbp-lightbox" data-title="Tiger<br>by Cosmin Capitanu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery5} alt="Keep Winning" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Keep Winning</div>
                  <div className="cbp-l-caption-desc">by Cosmin Capitanu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Matches Training">
          <a href={galleryImg} className="cbp-caption cbp-lightbox" data-title="Flat Roman Typeface Ui<br>by Cosmin Capitanu">
            <div className="cbp-caption-defaultWrap">
              <img src={galleryImg} alt="Drill Shoots" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Drill Shoots</div>
                  <div className="cbp-l-caption-desc">by Cosmin Capitanu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Training">
          <a href={gallery6} className="cbp-caption cbp-lightbox" data-title="Remind~Me More<br>by Tiberiu Neamu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery6} alt="Workout Buddy" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Keeping Practice</div>
                  <div className="cbp-l-caption-desc">by Tiberiu Neamu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item players">
          <a href={gallery1} className="cbp-caption cbp-lightbox" data-title="Workout Buddy<br>by Tiberiu Neamu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery1} alt="gallary 1" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Workout Buddy</div>
                  <div className="cbp-l-caption-desc">by Tiberiu Neamu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item players Training">
          <a href={gallery2} className="cbp-caption cbp-lightbox" data-title="Ski * Buddy<br>by Tiberiu Neamu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery2} alt="Training Session" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Training Session</div>
                  <div className="cbp-l-caption-desc">by Tiberiu Neamu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item players Matches">
          <a href={gallery8} className="cbp-caption cbp-lightbox" data-title="Virtualization Icon<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery8} alt="Keeping Practice" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Keeping Practice</div>
                  <div className="cbp-l-caption-desc">by Paul Flavius Nechita</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Achievement">
          <a href={gallery7} className="cbp-caption cbp-lightbox" data-title="World Clock<br>by Paul Flavius Nechita">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery7} alt=">FIFA Comes Home" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">FIFA Comes Home</div>
                  <div className="cbp-l-caption-desc">by Paul Flavius Nechita</div>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="cbp-item Training Matches">
          <a href={gallery9} className="cbp-caption cbp-lightbox" data-title="Sickpuppy<br>by Cosmin Capitanu">
            <div className="cbp-caption-defaultWrap">
              <img src={gallery9} alt="Morning Session" />
            </div>
            <div className="cbp-caption-activeWrap">
              <div className="cbp-l-caption-alignCenter">
                <div className="cbp-l-caption-body">
                  <div className="cbp-l-caption-title">Morning Session</div>
                  <div className="cbp-l-caption-desc">by Cosmin Capitanu</div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>;
};
export default OurGallery;