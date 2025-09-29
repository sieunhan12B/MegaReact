/* eslint-disable @typescript-eslint/no-this-alias */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from 'react';
import '@vendor/css/swiper.min.css';
import '@vendor/js/swiper.min.js';
import '@vendor/js/TweenMax.min.js';
import heroImg1 from '../assets/images/01hero.jpg';
import heroImg2 from '../assets/images/02hero.jpg';
import heroImg3 from '../assets/images/03hero.jpg';
import heroImg4 from '../assets/images/04hero.jpg';
import heroImg5 from '../assets/images/05hero.jpg';
import heroImg6 from '../assets/images/06hero.jpg';
import heroImg7 from '../assets/images/07hero.jpg';
import heroImg8 from '../assets/images/08hero.jpg';
import heroImg9 from '../assets/images/09hero.jpg';
import heroImg10 from '../assets/images/10hero.jpg';
import portfolioThumb1 from '../assets/images/portfolio-thumb1.jpg';
import portfolioThumb2 from '../assets/images/portfolio-thumb2.jpg';
import portfolioThumb3 from '../assets/images/portfolio-thumb3.jpg';
import portfolioThumb4 from '../assets/images/portfolio-thumb4.jpg';
import portfolioThumb5 from '../assets/images/portfolio-thumb5.jpg';
import portfolioThumb6 from '../assets/images/portfolio-thumb6.jpg';
import portfolioThumb7 from '../assets/images/portfolio-thumb7.jpg';
import portfolioThumb8 from '../assets/images/portfolio-thumb8.jpg';
import portfolioThumb9 from '../assets/images/portfolio-thumb9.jpg';
import portfolioThumb10 from '../assets/images/portfolio-thumb10.jpg';
const PilingSlide5 = () => {
  function swiperThumbs(swiper, settings) {
    /**
     * Loop over swiper instances
     */
    $(swiper).each(function () {
      const _this = this;

      /**
       * Default settings
       */
      const options = {
        element: 'swiper-thumbnails',
        activeClass: 'is-active',
        scope: undefined
      };

      /**
       * Merge user settings and default settings
       */
      $.extend(options, settings);
      let element;
      if (typeof options.scope !== "undefined") {
        element = $(_this.wrapperEl).closest(options.scope).find('.' + options.element);
      } else {
        element = $('.' + options.element);
      }

      /**
       * Get real activeIndex
       * @returns {*}
       */
      const realIndex = function realIndex(index) {
        // if index doesn't exist set index to activeIndex of swiper
        if (index === undefined) index = _this.activeIndex;

        // Check if swiper instance has loop before getting real index
        if (_this.params.loop) {
          return parseInt(_this.slides.eq(index).attr('data-swiper-slide-index'));
        } else {
          return index;
        }
      };
      const app = {
        init: function () {
          app.bindUIevents();
          app.updateActiveClasses(realIndex(_this.activeIndex));
        },
        bindUIevents: function () {
          /**
           * Bind click events to thumbs
           */
          element.children().each(function () {
            $(this).on('click', function () {
              // Get clicked index
              const index = parseInt(String($(this).index()));

              // Get difference between item clicked and current real active index.
              const difference = index - realIndex();

              // Move to slide that makes sense for the user by
              // checking what the current active slide is and adding the difference
              // this makes sure the swiper moves to a natural direction the user expects.
              app.moveToSlide(_this.activeIndex + difference);
              if (difference > 0) {
                const prevslidetitle = new window.TimelineLite();
                prevslidetitle.staggerTo($('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
                  scale: 0.9,
                  x: -100,
                  opacity: 0,
                  ease: window.Power2.easeInOut
                }, 0.02);
                const prevslidecaption = new window.TimelineLite();
                prevslidecaption.staggerTo($('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
                  x: -20,
                  opacity: 0,
                  delay: 0.3,
                  ease: window.Power2.easeIn
                }, 0.02);
                //
                const activeslidetitle = new window.TimelineLite();
                activeslidetitle.staggerTo($('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
                  scale: 1,
                  x: 0,
                  opacity: 1,
                  delay: 0.3,
                  ease: window.Power2.easeOut
                }, 0.02);
                const activeslidecaption = new window.TimelineLite();
                activeslidecaption.staggerTo($('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  delay: 0.6,
                  ease: window.Power2.easeOut
                }, 0.02);
                //
                const tl = new window.TimelineLite();
                $('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
                  tl.to(element, 0.3, {
                    scale: 1,
                    y: -20,
                    opacity: 0,
                    ease: window.Power2.easeIn
                  }, index * 0.01);
                });
                $('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
                  tl.to(element, 0.4, {
                    scale: 1,
                    y: 0,
                    opacity: 1,
                    delay: 0.3,
                    ease: window.Power2.easeOut
                  }, index * 0.01);
                });
              } else if (difference < 0) {
                const nextslidetitle = new window.TimelineLite();
                nextslidetitle.staggerTo($('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
                  scale: 1.1,
                  x: 100,
                  opacity: 0,
                  ease: window.Power2.easeInOut
                }, 0.02);
                const nextslidecaption = new window.TimelineLite();
                nextslidecaption.staggerTo($('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
                  x: 20,
                  opacity: 0,
                  delay: 0.3,
                  ease: window.Power2.easeIn
                }, 0.02);
                //
                const activeslidetitle = new window.TimelineLite();
                activeslidetitle.staggerTo($('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
                  scale: 1,
                  x: 0,
                  opacity: 1,
                  delay: 0.5,
                  ease: window.Power2.easeOut
                }, -0.02);
                const activeslidecaption = new window.TimelineLite();
                activeslidecaption.staggerTo($('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  delay: 0.6,
                  ease: window.Power2.easeOut
                }, -0.02);
                //
                const tl = new window.TimelineLite();
                $('.swiper-pagination-bullet').not('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
                  tl.to(element, 0.3, {
                    scale: 1,
                    y: 20,
                    opacity: 0,
                    ease: window.Power2.easeIn
                  }, index * 0.01);
                });
                $('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
                  tl.to(element, 0.4, {
                    scale: 1,
                    y: 0,
                    opacity: 1,
                    delay: 0.3,
                    ease: window.Power2.easeOut
                  }, index * 0.01);
                });
              }
            });
          });

          /**
           * Update thumbs on slideChange
           */
          _this.on('slideChange', function () {
            app.updateActiveClasses(realIndex());
          });
        },
        moveToSlide: function (index) {
          _this.slideTo(index);
        },
        updateActiveClasses: function (index) {
          element.children().removeClass(options.activeClass);
          element.children().eq(index).addClass(options.activeClass);
        }
      };
      app.init();
    });
  }
  function showCaseSwiper() {
    $('.section-image').each(function () {
      const image = $(this).data('src');
      $(this).css({
        'background-image': 'url(' + image + ')'
      });
    });
    if ($('#showcase-slider').length > 0) {
      const titles = [];
      const subtitle = [];
      const counter = [];
      $('#showcase-slider .swiper-slide').each(function () {
        titles.push($(this).data('title'));
        subtitle.push($(this).data('subtitle'));
        counter.push($(this).data('number'));
      });
      const interleaveOffset = 0.4;
      const swiperOptions = {
        direction: "vertical",
        loop: false,
        grabCursor: true,
        resistance: true,
        resistanceRatio: 0,
        speed: 1200,
        autoplay: false,
        effect: "slide",
        mousewheel: false,
        pagination: {
          el: '.showcase-pagination',
          clickable: false,
          renderBullet: function (index, className) {
            return '<div class="tab__link ' + className + '">' + '<div class="counter-wrap">' + '<div class="counter">' + counter[index] + '</div>' + '</div>' + '<div class="subtitle">' + subtitle[index] + '</div>' + '<div class="title">' + titles[index] + '</div>' + '</div>';
          }
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        },
        on: {
          progress: function () {
            const swiper = this;
            for (let i = 0; i < swiper.slides.length; i++) {
              const slideProgress = swiper.slides[i].progress;
              const innerOffset = swiper.width * interleaveOffset;
              const innerTranslate = slideProgress * innerOffset;
              swiper.slides[i].querySelector(".img-mask").style.transform = "translate3d(" + innerTranslate + "px,0, 0)";
            }
          },
          touchStart: function () {
            const swiper = this;
            for (let i = 0; i < swiper.slides.length; i++) {
              swiper.slides[i].style.transition = "";
            }
          },
          setTransition: function (speed) {
            const swiper = this;
            for (let i = 0; i < swiper.slides.length; i++) {
              swiper.slides[i].style.transition = speed + "ms";
              swiper.slides[i].querySelector(".img-mask").style.transition = speed + "ms";
            }
          },
          init: function () {
            $('.swiper-slide-active').find('video').each(function () {
              const thisGet = $(this).get(0);
              if (thisGet) thisGet.play();
            });
          },
          slideNextTransitionStart: function () {
            const prevslidetitle = new window.TimelineLite();
            prevslidetitle.staggerTo($('.swiper-pagination-bullet-active').prev().find('.title span'), 0.5, {
              scale: 0.9,
              x: -100,
              opacity: 0,
              ease: window.Power2.easeInOut
            }, 0.02);
            const prevslidecaption = new window.TimelineLite();
            prevslidecaption.staggerTo($('.swiper-pagination-bullet-active').prev().find('.subtitle'), 0.5, {
              x: -20,
              opacity: 0,
              delay: 0.3,
              ease: window.Power2.easeIn
            }, 0.02);
            const activeslidetitle = new window.TimelineLite();
            activeslidetitle.staggerTo($('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
              scale: 1,
              x: 0,
              opacity: 1,
              delay: 0.3,
              ease: window.Power2.easeOut
            }, 0.02);
            const activeslidecaption = new window.TimelineLite();
            activeslidecaption.staggerTo($('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
              x: 0,
              opacity: 1,
              scale: 1,
              delay: 0.6,
              ease: window.Power2.easeOut
            }, 0.02);
            const nextslidetitle = new window.TimelineLite();
            nextslidetitle.staggerTo($('.swiper-pagination-bullet-active').next().find('.title span'), 0.5, {
              scale: 1.1,
              x: 100,
              opacity: 0,
              ease: window.Power2.easeInOut
            }, 0.02);
            const nextslidecaption = new window.TimelineLite();
            nextslidecaption.staggerTo($('.swiper-pagination-bullet-active').next().find('.subtitle'), 0.5, {
              x: 20,
              opacity: 0,
              delay: 0.3,
              ease: window.Power2.easeIn
            }, 0.02);
            const tl = new window.TimelineLite();
            $('.swiper-pagination-bullet-active').prev().find('.counter').each(function (index, element) {
              tl.to(element, 0.3, {
                scale: 1,
                y: -20,
                opacity: 0,
                ease: window.Power2.easeIn
              }, index * 0.01);
            });
            $('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
              tl.to(element, 0.4, {
                scale: 1,
                y: 0,
                opacity: 1,
                delay: 0.3,
                ease: window.Power2.easeOut
              }, index * 0.01);
            });
            $('.swiper-pagination-bullet-active').next().find('.counter').each(function (index, element) {
              tl.to(element, 0.3, {
                scale: 1,
                y: 20,
                opacity: 0,
                ease: window.Power2.easeIn
              }, index * 0.01);
            });
          },
          slidePrevTransitionStart: function () {
            const prevslidetitle = new window.TimelineLite();
            prevslidetitle.staggerTo($('.swiper-pagination-bullet-active').prev().find('.title span'), 0.5, {
              scale: 1.1,
              x: -100,
              opacity: 0,
              ease: window.Power2.easeInOut
            }, -0.02);
            const prevslidecaption = new window.TimelineLite();
            prevslidecaption.staggerTo($('.swiper-pagination-bullet-active').prev().find('.subtitle'), 0.5, {
              x: -20,
              opacity: 0,
              delay: 0.3,
              ease: window.Power2.easeIn
            }, -0.02);
            const activeslidetitle = new window.TimelineLite();
            activeslidetitle.staggerTo($('.swiper-pagination-bullet-active').find('.title span'), 0.5, {
              scale: 1,
              x: 0,
              opacity: 1,
              delay: 0.5,
              ease: window.Power2.easeOut
            }, -0.02);
            const activeslidecaption = new window.TimelineLite();
            activeslidecaption.staggerTo($('.swiper-pagination-bullet-active').find('.subtitle'), 0.5, {
              x: 0,
              opacity: 1,
              scale: 1,
              delay: 0.6,
              ease: window.Power2.easeOut
            }, -0.02);
            const nextslidetitle = new window.TimelineLite();
            nextslidetitle.staggerTo($('.swiper-pagination-bullet-active').next().find('.title span'), 0.5, {
              scale: 0.9,
              x: 100,
              opacity: 0,
              ease: window.Power2.easeInOut
            }, -0.02);
            const nextslidecaption = new window.TimelineLite();
            nextslidecaption.staggerTo($('.swiper-pagination-bullet-active').next().find('.subtitle'), 0.5, {
              x: 20,
              opacity: 0,
              delay: 0.3,
              ease: window.Power2.easeIn
            }, -0.02);
            const tl = new window.TimelineLite();
            $('.swiper-pagination-bullet-active').prev().find('.counter').each(function (index, element) {
              tl.to(element, 0.3, {
                scale: 1,
                y: -20,
                opacity: 0,
                delay: 0.1,
                ease: window.Power2.easeIn
              }, index * 0.01);
            });
            $('.swiper-pagination-bullet-active').find('.counter').each(function (index, element) {
              tl.to(element, 0.4, {
                scale: 1,
                y: 0,
                opacity: 1,
                delay: 0.45,
                ease: window.Power2.easeOut
              }, index * 0.01);
            });
            $('.swiper-pagination-bullet-active').next().find('.counter').each(function (index, element) {
              tl.to(element, 0.3, {
                scale: 1,
                y: 20,
                opacity: 0,
                delay: 0.1,
                ease: window.Power2.easeIn
              }, index * 0.01);
            });
          }
        }
      };
      const swiper = new window.Swiper(".swiper-container", swiperOptions);
      swiperThumbs(swiper, {
        element: 'swiper-thumbnails',
        activeClass: 'is-active'
      });
      $('.title').each(function () {
        const words = $(this).text();
        const total = words.length;
        $(this).empty();
        for (let index = 0; index < total; index++) {
          $(this).append($("<span /> ").text(words[index]));
        }
      });

      // Tilt Showcase Wrapper
      const maxTilt = 1.5;
      let mouseX, mouseY;
      $(document).on("mousemove", function (event) {
        mouseX = event.pageX;
        mouseY = event.pageY;
      });
      $('#showcase-tilt').each(function () {
        const thisWidth = $(this).width();
        const thisHeight = $(this).height();
        const thisOffset = $(this).offset();
        $(document).mousemove(function () {
          const horTilt = mouseX / (thisWidth ?? 0) * (maxTilt * 2) - maxTilt;
          const verTilt = (mouseY - (thisOffset?.top ?? 0)) / (thisHeight ?? 0) * (maxTilt * 2) - maxTilt;
          window.TweenMax.to('#showcase-tilt', 1, {
            rotationY: horTilt,
            rotationX: verTilt,
            scale: 1.05,
            ease: window.Power1.easeOut
          });
        });
      });
      window.TweenMax.set($("#showcase-holder"), {
        opacity: 0,
        scale: 1.1
      });
      window.TweenMax.to($("#showcase-holder"), 0.8, {
        force3D: true,
        opacity: 1,
        scale: 1,
        delay: 0,
        ease: window.Power2.easeOut
      });
      window.TweenMax.to($(".swiper-pagination-bullet-active .subtitle"), 0.4, {
        force3D: true,
        opacity: 1,
        y: 0,
        delay: 0.1,
        ease: window.Power2.easeOut
      });
      window.TweenMax.to($(".swiper-pagination-bullet-active .title"), 0.4, {
        force3D: true,
        opacity: 1,
        y: 0,
        delay: 0.15,
        ease: window.Power2.easeOut
      });
      window.TweenMax.to($(".showcase-counter, .swiper-pagination-bullet-active .counter, .arrows-wrap"), 0.3, {
        force3D: true,
        opacity: 1,
        delay: 0.15,
        ease: window.Power2.easeOut
      });
    }
  }
  useEffect(() => {
    showCaseSwiper();
  }, []);
  return <section className="section portfolio-sec" id="page5">
      <div id="content-scroll">
        <h2 className="d-none">sas</h2>
        <div id="showcase-holder">
          <div id="showcase-tilt-wrap">
            <div id="showcase-tilt">
              <div id="showcase-slider" className="swiper-container">
                <div className="swiper-wrapper">
                  <div className="swiper-slide" data-title="FOREST HOUSE" data-subtitle="Photography" data-number={1}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg1} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project01.html" />
                  </div>
                  <div className="swiper-slide" data-title="ATHLETE CLASS" data-subtitle="Photography" data-number={2}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg2} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project02.html" />
                  </div>
                  <div className="swiper-slide bg-video" data-title="GOTI SAAB" data-subtitle="Video" data-number={3}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg3}>
                      </div>
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project03.html" />
                  </div>
                  <div className="swiper-slide" data-title="LADY IN WHITE" data-subtitle="Design" data-number={4}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg4} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project04.html" />
                  </div>
                  <div className="swiper-slide" data-title="CREATIVE FUTURE" data-subtitle="Design" data-number={5}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg5} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project05.html" />
                  </div>
                  <div className="swiper-slide" data-title="ANTIQUE CHOICE" data-subtitle="Photography" data-number={6}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg6} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project06.html" />
                  </div>
                  <div className="swiper-slide" data-title="KALASHAKALA" data-subtitle="Design" data-number={7}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg7} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project07.html" />
                  </div>
                  <div className="swiper-slide" data-title="WILD LIFE" data-subtitle="Photography" data-number={8}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg8} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project08.html" />
                  </div>
                  <div className="swiper-slide" data-title="GLAMOUR QUEEN" data-subtitle="Architecture" data-number={9}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg9} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project09.html" />
                  </div>
                  <div className="swiper-slide" data-title="DRAMA QUEEN" data-subtitle="Photography" data-number={10}>
                    <div className="img-mask">
                      <div className="section-image" data-src={heroImg10} />
                    </div>
                    <a className="showcase-link-project" data-type="page-transition" href="project10.html" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="showcase-pagination-wrap">
            <div className="showcase-counter">
              <span data-total={10} />
            </div>
            <div className="showcase-pagination" />
            <div className="caption-border left" />
            <div className="caption-border right" />
            <div className="arrows-wrap ">
              <div className="prev-wrap animated-wrap"><div className="swiper-button-prev swiper-button-white parallax-element animated-element" /></div>
              <div className="next-wrap animated-wrap"><div className="swiper-button-next swiper-button-white parallax-element animated-element" /></div>
            </div>
          </div>
        </div>
        <div className="swiper-thumbnails link">
          <button className="bullet"><img src={portfolioThumb1} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb2} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb3} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb4} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb5} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb6} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb7} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb8} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb9} alt="img" /> </button>
          <button className="bullet"><img src={portfolioThumb10} alt="img" /> </button>
        </div>
      </div>
    </section>;
};
export default PilingSlide5;