import { Col } from "react-bootstrap";
const SlideCard = ({
  item
}) => {
  const {
    image,
    title,
    subtitle
  } = item;
  return <Col md={4} className="wrap-item">
      <div className="item-container effect-sadie">
        <img src={image} alt="work" />
        <a className="fancybox-media overlay" href={image} data-fancybox="images">
          <div className="overlay-inner">
            <h4>{title}</h4>
            <p>
              {subtitle}
            </p>
          </div>
        </a>
      </div>
    </Col>;
};
export default SlideCard;