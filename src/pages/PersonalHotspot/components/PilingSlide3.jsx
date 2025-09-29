/* eslint-disable no-var */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
const PilingSlide3 = () => {
  useEffect(() => {
    const timelines = $('.cd-horizontal-timeline'),
      eventsMinDistance = 65;
    timelines.length > 0 && initTimeline(timelines);
    function initTimeline(timelines) {
      timelines.each(function () {
        const timeline = $(this),
          timelineComponents = {};
        //cache timeline components
        timelineComponents['timelineWrapper'] = timeline.find('.events-wrapper');
        timelineComponents['eventsWrapper'] = timelineComponents['timelineWrapper'].children('.events');
        timelineComponents['fillingLine'] = timelineComponents['eventsWrapper'].children('.filling-line');
        timelineComponents['timelineEvents'] = timelineComponents['eventsWrapper'].find('a');
        timelineComponents['timelineDates'] = parseDate(timelineComponents['timelineEvents']);
        timelineComponents['eventsMinLapse'] = minLapse(timelineComponents['timelineDates']);
        timelineComponents['timelineNavigation'] = timeline.find('.cd-timeline-navigation');
        timelineComponents['eventsContent'] = timeline.children('.events-content');

        //assign a left postion to the single events along the timeline
        setDatePosition(timelineComponents, eventsMinDistance);
        //assign a width to the timeline
        const timelineTotWidth = setTimelineWidth(timelineComponents, eventsMinDistance);
        //the timeline has been initialize - show it
        timeline.addClass('loaded');

        //detect click on the next arrow
        timelineComponents['timelineNavigation'].on('click', '.next', function (event) {
          event.preventDefault();
          updateSlide(timelineComponents, timelineTotWidth, 'next');
        });
        //detect click on the prev arrow
        timelineComponents['timelineNavigation'].on('click', '.prev', function (event) {
          event.preventDefault();
          updateSlide(timelineComponents, timelineTotWidth, 'prev');
        });
        //detect click on the a single event - show new event content
        timelineComponents['eventsWrapper'].on('click', 'a', function (event) {
          event.preventDefault();
          timelineComponents['timelineEvents'].removeClass('selected');
          $(this).addClass('selected');
          updateOlderEvents($(this));
          updateFilling($(this), timelineComponents['fillingLine'], timelineTotWidth);
          updateVisibleContent($(this), timelineComponents['eventsContent']);
        });

        //on swipe, show next/prev event content
        timelineComponents['eventsContent'].on('swipeleft', function () {
          const mq = checkMQ();
          mq == 'mobile' && showNewContent(timelineComponents, timelineTotWidth, 'next');
        });
        timelineComponents['eventsContent'].on('swiperight', function () {
          const mq = checkMQ();
          mq == 'mobile' && showNewContent(timelineComponents, timelineTotWidth, 'prev');
        });

        //keyboard navigation
        $(document).keyup(function (event) {
          if (event.which == 37 && elementInViewport(timeline.get(0))) {
            showNewContent(timelineComponents, timelineTotWidth, 'prev');
          } else if (event.which == 39 && elementInViewport(timeline.get(0))) {
            showNewContent(timelineComponents, timelineTotWidth, 'next');
          }
        });
      });
    }
    function updateSlide(timelineComponents, timelineTotWidth, string) {
      //retrieve translateX value of timelineComponents['eventsWrapper']
      const translateValue = getTranslateValue(timelineComponents['eventsWrapper']),
        wrapperWidth = Number(timelineComponents['timelineWrapper'].css('width').replace('px', ''));
      //translate the timeline to the left('next')/right('prev')
      string == 'next' ? translateTimeline(timelineComponents, translateValue - wrapperWidth + eventsMinDistance, wrapperWidth - timelineTotWidth) : translateTimeline(timelineComponents, translateValue + wrapperWidth - eventsMinDistance);
    }
    function showNewContent(timelineComponents, timelineTotWidth, string) {
      //go from one event to the next/previous one
      const visibleContent = timelineComponents['eventsContent'].find('.selected'),
        newContent = string == 'next' ? visibleContent.next() : visibleContent.prev();
      if (newContent.length > 0) {
        //if there's a next/prev event - show it
        const selectedDate = timelineComponents['eventsWrapper'].find('.selected'),
          newEvent = string == 'next' ? selectedDate.parent('li').next('li').children('a') : selectedDate.parent('li').prev('li').children('a');
        updateFilling(newEvent, timelineComponents['fillingLine'], timelineTotWidth);
        updateVisibleContent(newEvent, timelineComponents['eventsContent']);
        newEvent.addClass('selected');
        selectedDate.removeClass('selected');
        updateOlderEvents(newEvent);
        updateTimelinePosition(string, newEvent, timelineComponents);
      }
    }
    function updateTimelinePosition(string, event, timelineComponents) {
      //translate timeline to the left/right according to the position of the selected event
      const eventStyle = window.getComputedStyle(event.get(0), null),
        eventLeft = Number(eventStyle.getPropertyValue("left").replace('px', '')),
        timelineWidth = Number(timelineComponents['timelineWrapper'].css('width').replace('px', '')),
        timelineTotWidth = Number(timelineComponents['eventsWrapper'].css('width').replace('px', ''));
      const timelineTranslate = getTranslateValue(timelineComponents['eventsWrapper']);
      if (string == 'next' && eventLeft > timelineWidth - timelineTranslate || string == 'prev' && eventLeft < -timelineTranslate) {
        translateTimeline(timelineComponents, -eventLeft + timelineWidth / 2, timelineWidth - timelineTotWidth);
      }
    }
    function translateTimeline(timelineComponents, value, totWidth) {
      const eventsWrapper = timelineComponents['eventsWrapper'].get(0);
      value = value > 0 ? 0 : value; //only negative translate value
      value = !(typeof totWidth === 'undefined') && value < totWidth ? totWidth : value; //do not translate more than timeline width
      setTransformValue(eventsWrapper, 'translateX', value + 'px');
      //update navigation arrows visibility
      value == 0 ? timelineComponents['timelineNavigation'].find('.prev').addClass('inactive') : timelineComponents['timelineNavigation'].find('.prev').removeClass('inactive');
      value == totWidth ? timelineComponents['timelineNavigation'].find('.next').addClass('inactive') : timelineComponents['timelineNavigation'].find('.next').removeClass('inactive');
    }
    function updateFilling(selectedEvent, filling, totWidth) {
      //change .filling-line length according to the selected event
      const eventStyle = window.getComputedStyle(selectedEvent.get(0), null);
      let eventLeft = eventStyle.getPropertyValue("left");
      const eventWidth = eventStyle.getPropertyValue("width");
      eventLeft = Number(eventLeft.replace('px', '')) + Number(eventWidth.replace('px', '')) / 2;
      const scaleValue = eventLeft / totWidth;
      setTransformValue(filling.get(0), 'scaleX', scaleValue);
    }
    function setDatePosition(timelineComponents, min) {
      for (let i = 0; i < timelineComponents['timelineDates'].length; i++) {
        const distance = daydiff(timelineComponents['timelineDates'][0], timelineComponents['timelineDates'][i]),
          distanceNorm = Math.round(distance / timelineComponents['eventsMinLapse']) + 2;
        timelineComponents['timelineEvents'].eq(i).css('left', distanceNorm * min + 'px');
      }
    }
    function setTimelineWidth(timelineComponents, width) {
      const timeSpan = daydiff(timelineComponents['timelineDates'][0], timelineComponents['timelineDates'][timelineComponents['timelineDates'].length - 1]),
        timeSpanNorm = timeSpan / timelineComponents['eventsMinLapse'],
        timeSpanNorm1 = Math.round(timeSpanNorm) + 4,
        totalWidth = timeSpanNorm1 * width;
      timelineComponents['eventsWrapper'].css('width', totalWidth + 'px');
      updateFilling(timelineComponents['eventsWrapper'].find('a.selected'), timelineComponents['fillingLine'], totalWidth);
      updateTimelinePosition('next', timelineComponents['eventsWrapper'].find('a.selected'), timelineComponents);
      return totalWidth;
    }
    function updateVisibleContent(event, eventsContent) {
      const eventDate = event.data('date'),
        visibleContent = eventsContent.find('.selected'),
        selectedContent = eventsContent.find('[data-date="' + eventDate + '"]'),
        selectedContentHeight = selectedContent.height();
      if (selectedContent.index() > visibleContent.index()) {
        var classEnetering = 'selected enter-right',
          classLeaving = 'leave-left';
      } else {
        var classEnetering = 'selected enter-left',
          classLeaving = 'leave-right';
      }
      selectedContent.attr('class', classEnetering);
      visibleContent.attr('class', classLeaving).one('webkitAnimationEnd oanimationend msAnimationEnd animationend', function () {
        visibleContent.removeClass('leave-right leave-left');
        selectedContent.removeClass('enter-left enter-right');
      });
      eventsContent.css('height', selectedContentHeight + 'px');
    }
    function updateOlderEvents(event) {
      event.parent('li').prevAll('li').children('a').addClass('older-event').end().end().nextAll('li').children('a').removeClass('older-event');
    }
    function getTranslateValue(timeline) {
      const timelineStyle = window.getComputedStyle(timeline.get(0), null),
        timelineTranslate = timelineStyle.getPropertyValue("-webkit-transform") || timelineStyle.getPropertyValue("-moz-transform") || timelineStyle.getPropertyValue("-ms-transform") || timelineStyle.getPropertyValue("-o-transform") || timelineStyle.getPropertyValue("transform");
      if (timelineTranslate.indexOf('(') >= 0) {
        let timelineTranslate1 = timelineTranslate.split('(')[1];
        timelineTranslate1 = timelineTranslate1.split(')')[0];
        timelineTranslate1 = timelineTranslate1.split(',');
        return timelineTranslate1[4];
      } else {
        return 0;
      }
    }
    function setTransformValue(element, property, value) {
      element.style["-webkit-transform"] = property + "(" + value + ")";
      element.style["-moz-transform"] = property + "(" + value + ")";
      element.style["-ms-transform"] = property + "(" + value + ")";
      element.style["-o-transform"] = property + "(" + value + ")";
      element.style["transform"] = property + "(" + value + ")";
    }

    //based on http://stackoverflow.com/questions/542938/how-do-i-get-the-number-of-days-between-two-dates-in-javascript
    function parseDate(events) {
      const dateArrays = [];
      events.each(function () {
        const singleDate = $(this),
          dateComp = singleDate.data('date').split('T');
        if (dateComp.length > 1) {
          //both DD/MM/YEAR and time are provided
          var dayComp = dateComp[0].split('/'),
            timeComp = dateComp[1].split(':');
        } else if (dateComp[0].indexOf(':') >= 0) {
          //only time is provide
          var dayComp = ["2000", "0", "0"],
            timeComp = dateComp[0].split(':');
        } else {
          //only DD/MM/YEAR
          var dayComp = dateComp[0].split('/'),
            timeComp = ["0", "0"];
        }
        const newDate = new Date(dayComp[2], dayComp[1] - 1, dayComp[0], timeComp[0], timeComp[1]);
        dateArrays.push(newDate);
      });
      return dateArrays;
    }
    function daydiff(first, second) {
      return Math.round(second - first);
    }
    function minLapse(dates) {
      //determine the minimum distance among events
      const dateDistances = [];
      for (let i = 1; i < dates.length; i++) {
        const distance = daydiff(dates[i - 1], dates[i]);
        dateDistances.push(distance);
      }
      return Math.min.apply(null, dateDistances);
    }

    /*
        How to tell if a DOM element is visible in the current viewport?
        http://stackoverflow.com/questions/123999/how-to-tell-if-a-dom-element-is-visible-in-the-current-viewport
    */

    function elementInViewport(el) {
      let top = el.offsetTop;
      let left = el.offsetLeft;
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      while (el.offsetParent) {
        el = el.offsetParent;
        top += el.offsetTop;
        left += el.offsetLeft;
      }
      return top < window.pageYOffset + window.innerHeight && left < window.pageXOffset + window.innerWidth && top + height > window.pageYOffset && left + width > window.pageXOffset;
    }
    function checkMQ() {
      //check if mobile or desktop device
      const element = document.querySelector('.cd-horizontal-timeline');
      if (element) return window.getComputedStyle(element, '::before').getPropertyValue('content').replace(/'/g, "").replace(/"/g, "");
    }
  }, []);
  return <section className="section slide3 timeline-bg" id="timeline">
      <Container>
        <Row className="pb-5 heading-row">
          <Col xs={12} md={7}>
            <h3 className="main-font text-uppercase"><span className="text-yellow d-block text-uppercase"> My Career </span> <span> History &amp; Timeline </span></h3>
            <p className="py-2 alt-font">Please look what I have done so far in my life.</p>
          </Col>
          <Col xs={12} md={5} className="text-md-right pt-4 pt-md-0">
            <h2 className="m-0 text-yellow main-font">29</h2>
            <p className="alt-font">Years Old</p>
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <div className="cd-horizontal-timeline loaded">
              <div className="timeline">
                <div className="events-wrapper">
                  <div className="events" style={{
                  width: 2200
                }}>
                    <ol>
                      <li><a href="#" data-date="16/01/2017" className="older-event selected">2003</a></li>
                      <li><a href="#" data-date="28/02/2017" style={{
                        left: 200
                      }}>2005</a></li>
                      <li><a href="#" data-date="20/04/2017" style={{
                        left: 200
                      }}>2007</a></li>
                      <li><a href="#" data-date="20/05/2017" style={{
                        left: 200
                      }}>2009</a></li>
                      <li><a href="#" data-date="09/07/2017" style={{
                        left: 200
                      }}>2011</a></li>
                      <li><a href="#" data-date="30/08/2017" style={{
                        left: 200
                      }}>2013</a></li>
                      <li><a href="#" data-date="15/09/2017" style={{
                        left: 200
                      }}>2015</a></li>
                      <li><a href="#" data-date="01/11/2017" style={{
                        left: 200
                      }}>2017</a></li>
                      <li><a href="#" data-date="10/12/2017" style={{
                        left: 200
                      }}>2019</a></li>
                      <li><a href="#" data-date="19/01/2018" style={{
                        left: 200
                      }}>2020</a></li>
                      <li><a href="#" data-date="03/03/2018" style={{
                        left: 200
                      }}>2020</a></li>
                    </ol>
                    <span className="filling-line" aria-hidden="true" />
                  </div>
                </div>
                <ul className="cd-timeline-navigation">
                  <li><a href="#" className="prev">Prev</a></li>
                  <li><a href="#" className="next">Next</a></li>
                </ul>
              </div>
              <div className="events-content">
                <ol>
                  <li className="selected" data-date="16/01/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">15 MAY 2003</h4>
                        <h2 className="main-font">I had graduated from university</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={3} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">What I learned </h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Final year project</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="28/02/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">24 Sep 2005</h4>
                        <h2 className="main-font">I Took Responsibility In Life</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <div className="sub-content">
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur eos excepturi minus quae. Autem distinctio ea eius laudantium nostrum. Assumenda distinctio eaque enim eveniet, id quas veritatis. Asperiores, facilis provident.</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur eos excepturi minus quae. Autem distinctio ea eius laudantium nostrum. Assumenda distinctio eaque enim eveniet, id quas veritatis. Asperiores, facilis provident.</p>
                      </div>
                    </Row>
                  </li>
                  <li data-date="20/04/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">02 Sep 2007</h4>
                        <h2 className="main-font">Started Working With Companies</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col md={6} xs={12} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci,
                            aperiam aut exercitationem facere itaque laboriosam maxime minus molestiae nemo nulla
                            officiis placeat quam quasi quisquam repudiandae </p>
                        </div>
                      </Col>
                      <Col xs={12} md={6} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda
                            atque cumque ducimus eveniet fugit impedit incidunt ipsam libero maxime, perferendis,
                            quam quasi ratione reiciendis. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="20/05/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">26 Feb 2009</h4>
                        <h2 className="main-font">Started Dealing Clients Online </h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={4} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={4}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={4} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">What I learned </h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="09/07/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">24 MAY 2011</h4>
                        <h2 className="main-font">Established My Own Company</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <div className="sub-content">
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur eos excepturi minus quae. Autem distinctio ea eius laudantium nostrum. Assumenda distinctio eaque enim eveniet, id quas veritatis. Asperiores, facilis provident.</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur eos excepturi minus quae. Autem distinctio ea eius laudantium nostrum. Assumenda distinctio eaque enim eveniet, id quas veritatis. Asperiores, facilis provident.</p>
                      </div>
                    </Row>
                  </li>
                  <li data-date="30/08/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">16 Jan 2013</h4>
                        <h2 className="main-font">Successfully Establish My Business </h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col md={6} xs={12} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci,
                            aperiam aut exercitationem facere itaque laboriosam maxime minus molestiae nemo nulla
                            officiis placeat quam quasi quisquam repudiandae </p>
                        </div>
                      </Col>
                      <Col xs={12} md={6} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda
                            atque cumque ducimus eveniet fugit impedit incidunt ipsam libero maxime, perferendis,
                            quam quasi ratione reiciendis. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="15/09/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">15 MAY 2015</h4>
                        <h2 className="main-font">I had graduated from university</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={3} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">What I learned </h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Final year project</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="01/11/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">20 Aug 2017</h4>
                        <h2 className="main-font">Started Working On Expand Business</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={12} className="pl-md-0">
                        <div className="sub-content">
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="10/12/2017">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">15 MAY 2019</h4>
                        <h2 className="main-font">I had graduated from university</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={3} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3}>
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">What I learned </h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                      <Col xs={12} md={3} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Final year project</h5>
                          <p className="alt-font">Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="19/01/2018">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">28 Oct 2020</h4>
                        <h2 className="main-font">Successful In Expanding Business World Wide </h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col md={6} xs={12} className="pl-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">Major subjects</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci,
                            aperiam aut exercitationem facere itaque laboriosam maxime minus molestiae nemo nulla
                            officiis placeat quam quasi quisquam repudiandae </p>
                        </div>
                      </Col>
                      <Col xs={12} md={6} className="pr-md-0">
                        <div className="sub-content">
                          <h5 className="text-uppercase main-font text-yellow">My Achievements</h5>
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda
                            atque cumque ducimus eveniet fugit impedit incidunt ipsam libero maxime, perferendis,
                            quam quasi ratione reiciendis. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                  <li data-date="03/03/2018">
                    <Col xs={12} className="pl-md-0">
                      <div className="main-content text-uppercase">
                        <h4 className="text-yellow main-font font-weight-normal">15 MAY 2020</h4>
                        <h2 className="main-font">Looking Forward For More Opportunities</h2>
                      </div>
                    </Col>
                    <Row className="align-items-center">
                      <Col xs={12} md={12} className="pl-md-0">
                        <div className="sub-content">
                          <p className="alt-font">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Curabitur mollis bibendum luctus. Duis suscipit vitae dui sed suscipit. </p>
                        </div>
                      </Col>
                    </Row>
                  </li>
                </ol>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default PilingSlide3;