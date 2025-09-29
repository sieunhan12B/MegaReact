import { Col, Row } from "react-bootstrap";
const ColorDivider = () => {
  return <Row className="color-lines  no-gutters">
      <Col xs={4} className="bg-red" />
      <Col xs={4} className="bg-purple" />
      <Col xs={4} className="bg-green" />
    </Row>;
};
export default ColorDivider;