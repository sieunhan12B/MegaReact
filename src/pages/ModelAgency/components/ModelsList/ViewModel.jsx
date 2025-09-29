const ViewModel = ({
  model
}) => {
  const {
    image,
    location,
    name
  } = model;
  return <div className="col-12 col-md-6 col-lg-3 item speaker-info">
      <div className="image-holder">
        <img src={image} alt="speaker" />
        <div className="overlay d-flex justify-content-center align-items-center">
          <div className="speaker-links">
            <ul>
              <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
              <li><a href="#"><i className="fab fa-twitter" /></a></li>
              <li><a href="#"><i className="fab fa-instagram" /></a></li>
            </ul>
          </div>
        </div>
      </div>
      <h4 className="speaker-name">{name}</h4>
      <p className="speaker-detail">{location}</p>
    </div>;
};
export default ViewModel;