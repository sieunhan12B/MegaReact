import { useEffect } from 'react';
const Preloader = () => {
  useEffect(() => {
    setTimeout(function () {
      $('.loader-bg').fadeToggle();
    }, 2000);
  }, []);
  return <div className="loader-bg">
      <div id="building">
        <div id="blocks">
          <div className="b" id="b1" />
          <div className="b" id="b2" />
          <div className="b" id="b3" />
          <div className="b" id="b4" />
        </div>
      </div>
    </div>;
};
export default Preloader;