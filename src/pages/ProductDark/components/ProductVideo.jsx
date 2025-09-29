import videoBg from '../assets/img/video-bg.jpg';
const ProductVideo = () => {
  return <section className="video-sec" id="overview">
      <div className="video-image">
        <img src={videoBg} alt="Image" />
        <a data-fancybox="video" href="https://www.youtube.com/watch?v=yoo6Hsuw9Mk&ab_channel=ZipHD" className="video-play-button position-absolute">
          <i className="las la-play" />
        </a>
      </div>
    </section>;
};
export default ProductVideo;