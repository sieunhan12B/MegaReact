import { Col, Container, Nav, NavItem, NavLink, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';
import test1 from "../assets/img/test1.jpg";
const AccountSection = () => {
  return <section className="account-sec padding-top padding-bottom bg-2">
      <Container>
        <TabContainer defaultActiveKey="account">
          <Row className="border-row">
            <Col xs={12} lg={4}>
              <div className="menu-bar">
                <div className="user-globe-details text-center">
                  <div className="img-holder rounded-pill">
                    <img src={test1} alt="picture" className="rounded-pill" />
                  </div>
                  <h4 className="user-name">Burak Deniz</h4>
                  <span className="user-number">+918982762662</span>
                </div>
                <div className="menu-tabs">
                  <Nav variant='tabs' className="flex-column nav-pills" id="myTab" role="tablist">
                    <NavItem>
                      <NavLink className="nav-link" id="home-tab" data-toggle="tab" eventKey="account" role="tab" aria-controls="account"><i className="lni lni-pointer-right mr-1" />Account</NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink id="profile-tab" data-toggle="tab" eventKey="profile" role="tab" aria-controls="profile" aria-selected="false"><i className="lni lni-fresh-juice mr-1" /> My Orders</NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink id="contact-tab" data-toggle="tab" eventKey="contact" role="tab" aria-controls="contact" aria-selected="false"><i className="lni lni-lock mr-1" /> Logout</NavLink>
                    </NavItem>
                  </Nav>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={8}>
              <div className="main-content">
                <TabContent>
                  <TabPane className="fade show" eventKey="account" role="tabpanel" aria-labelledby="account-tab">
                    <p className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
                    </p>
                  </TabPane>
                  <TabPane className="fade" eventKey="profile" role="tabpanel" aria-labelledby="profile-tab">
                    <p className="text">
                      So established fact that a reader will be distracted.
                    </p>
                    <table className="table table-hover table-dark bg-black">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First</th>
                          <th scope="col">Last</th>
                          <th scope="col">Handle</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>Mark</td>
                          <td>Otto</td>
                          <td>@mdo</td>
                        </tr>
                        <tr>
                          <th scope="row">2</th>
                          <td>Jacob</td>
                          <td>Thornton</td>
                          <td>@fat</td>
                        </tr>
                        <tr>
                          <th scope="row">3</th>
                          <td colSpan={2}>Larry the Bird</td>
                          <td>@twitter</td>
                        </tr>
                      </tbody>
                    </table>
                  </TabPane>
                  <TabPane className="fade" eventKey="contact" role="tabpanel" aria-labelledby="contact-tab">
                    <p className="text">
                      It is a fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
                    </p>
                  </TabPane>
                </TabContent>
              </div>
            </Col>
          </Row>
        </TabContainer>
      </Container>
    </section>;
};
export default AccountSection;