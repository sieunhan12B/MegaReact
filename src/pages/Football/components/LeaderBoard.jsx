import { leaderBoardData } from './data';
import teamLogo4 from '../assets/img/team-logo4.png';
import teamLogo1 from '../assets/img/team-logo1.png';
import { Col, Container, Row } from 'react-bootstrap';
const LeaderBoard = () => {
  return <section className="leaderboard bacKground-svg" id="leaderboard">
      <Container>
        <Row>
          <Col sm={12} md={12} lg={6}>
            <div className="heading-box">
              <h4>NEXT MATCH</h4>
            </div>
            <Row className="no-gutters count-down">
              <Col xs={3} className="timer">
                <h5 className="days" />
                <span>Days</span>
              </Col>
              <Col xs={3} className="timer">
                <h5 className="hours" />
                <span>Hrs</span>
              </Col>
              <Col xs={3} className="timer">
                <h5 className="minutes" />
                <span>Mins</span>
              </Col>
              <Col xs={3} className="timer">
                <h5 className="seconds" />
                <span>Secs</span>
              </Col>
            </Row>
            <Row className="no-gutters coming-match">
              <Col sm={12} md={12} lg={4} className="text-center">
                <div className="team-1-box">
                  <div className="image-holder">
                    <img src={teamLogo1} alt="team1" />
                  </div>
                  <h6>MADRID FC</h6>
                </div>
              </Col>
              <Col sm={12} md={12} lg={4} className="text-center up-coming-verser">
                <span className="verse-text"> - VS -</span>
              </Col>
              <Col sm={12} md={12} lg={4} className="text-center">
                <div className="team-1-box">
                  <div className="image-holder">
                    <img src={teamLogo4} alt="team1" />
                  </div>
                  <h6>THUNDER WAVES</h6>
                </div>
              </Col>
            </Row>
          </Col>
          <Col sm={12} md={12} lg={6}>
            <div className="heading-box manage-spacing-small">
              <h4>LEADERBOARD</h4>
            </div>
            <Row>
              <Col xs={12}>
                <table className="table point-table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">TEAM</th>
                      <th scope="col">P</th>
                      <th scope="col">W</th>
                      <th scope="col">L</th>
                      <th scope="col">PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderBoardData.map(team => {
                    return <tr key={team.id}>
                          <th scope="row">{team.id}</th>
                          <td>{team.team}</td>
                          <td>{team.p}</td>
                          <td>{team.w}</td>
                          <td>{team.l}</td>
                          <td>{team.pts}</td>
                        </tr>;
                  })}
                  </tbody>
                </table>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default LeaderBoard;