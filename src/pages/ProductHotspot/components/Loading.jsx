import { useEffect } from "react";
const Loading = () => {
  function loadingTimeout() {
    $('.side-menu').removeClass('hidden');
    setTimeout(function () {
      $(".loader-bg").fadeOut("slow");
    }, 1000);
  }
  useEffect(() => {
    loadingTimeout();
  }, []);
  return <div className="loader-bg">
      <div id="container">
        <svg viewBox="0 0 100 100">
          <defs>
            <filter id="shadow">
              <feDropShadow dx={0} dy={0} stdDeviation="0.5" floodColor="#dabd1d" />
            </filter>
          </defs>
          <circle id="spinner" style={{
          fill: 'transparent',
          stroke: '#ed2d34',
          strokeWidth: 8,
          strokeLinecap: 'round',
          filter: 'url(#shadow)'
        }} cx={50} cy={50} r={45} />
        </svg>
      </div>
    </div>;
};
export default Loading;