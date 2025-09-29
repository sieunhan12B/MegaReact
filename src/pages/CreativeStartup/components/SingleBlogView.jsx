import { Col, Container, Row } from 'react-bootstrap';
import blog1 from '../assets/img/blogs/1.jpg';
import blogAd from '../assets/img/blogs/advertisment.jpg';
import blogB2 from '../assets/img/blogs/b2.jpg';
import blogB3 from '../assets/img/blogs/b3.jpg';
import blogB4 from '../assets/img/blogs/b4.jpg';
import blogP1 from '../assets/img/blogs/p1.jpg';
import blogP2 from '../assets/img/blogs/p2.jpg';
import blogP3 from '../assets/img/blogs/p3.jpg';
import blogVid from '../assets/img/blogs/video.mp4';
import blogWriter from '../assets/img/blogs/writer.jpg';
import { Link } from 'react-router-dom';
const SingleBlogView = () => {
  return <section className="main" id="main">
      <div className="blog-content padding-top padding-bottom">
        <Container>
          <Row>
            <Col xs={12} lg={8}>
              <div className="main_content text-center text-lg-left">
                <div className="detail_blog">
                  <div className="blog_detail">
                    <p className="blog-sub-heading text-center"><span />Most flexible one page</p>
                    <h2>Post With A Preview Images</h2>
                    <span className="d-blog-text"><a href="#">JUNE 24, 2019</a> | BY <a href="#">MARK ANDERSON</a> | <a href="#">PHOTOGRAPHY</a>, <a href="#">MUSIC</a></span>
                    <p className="d-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Aliquam erat volutpat.
                      <br /><br />Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. .Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit.</p>
                    <p className="d-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Ut bibendum lacus vestibulum maximus suscipit. Nam ut rutrum ex, venenatis sollicitudin urna.
                      <br /><br />Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Nam ut rutrum ex, venenatis sollicitudin urna.
                      Ut bibendum lacus vestibulum maximus suscipit...</p>
                    <ul className="text-left">
                      <li>Nam ut rutrum ex venenatis sollicitudin.</li>
                      <li>Aliquam erat volutpat.</li>
                      <li>Nam ut rutrum ex erat volutpat.</li>
                    </ul>
                    <video id="player1" style={{
                    maxWidth: '100%'
                  }} preload="none" controls poster={blog1} playsInline>
                      <source src={blogVid} type="video/mp4" />
                    </video>
                    <p className="d-text">
                      Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Quisque vitae nibh iaculis neque blandit euismod.
                      <br /><br />
                      Maecenas sit amet purus eget ipsum elementum venenatis. Aenean maximus urna magna, quis rutrum mi semper non. Cras rhoncus elit non arcu hendrerit rhoncus. Pellentesque dignissim volutpat orci at interdum. In id ipsum volutpat.
                    </p>
                    <div className="qoute">
                      <p className="blog-sub-heading text-center"><span />Most flexible one page</p>
                      <p className="q-text">You’ve gotta dance like there’s nobody watching, love like you’ll never be hurt, sing like there’s nobody listening, and live like it’s heaven on earth.</p>
                      <span className="q-name">Archard . William</span>
                    </div>
                    <p className="d-text">Maecenas sit amet purus eget ipsum elementum venenatis. Aenean maximus urna magna, quis rutrum mi semper non. Cras rhoncus elit non arcu hendrerit rhoncus.</p>
                    <Row className="cube-sec no-gutters">
                      <Col xs={12} md={6} className="pr-0 pr-md-2 pb-3">
                        <img src={blogB2} alt="image" />
                      </Col>
                      <Col xs={12} md={6} className="pl-0 pl-md-2 pb-3">
                        <img src={blogB3} alt="image" />
                      </Col>
                      <Col xs={12}>
                        <img src={blogB4} alt="image" />
                      </Col>
                    </Row>
                    <p className="d-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Quisque vitae nibh iaculis neque blandit euismod.
                      <br /><br />
                      Maecenas sit amet purus eget ipsum elementum venenatis. Aenean maximus urna magna, quis rutrum mi semper non. Cras rhoncus elit non arcu hendrerit rhoncus. Pellentesque dignissim volutpat orci at interdum. In id ipsum volutpat.</p>
                    <Row className="social">
                      <Col xs={12} md={8} className="tags pb-3 pb-md-0">
                        <span><a> Image</a></span>
                        <span><a>Project</a></span>
                        <span><a>Studio</a></span>
                      </Col>
                      <Col xs={12} md={4} className="social-tags text-center text-md-right">
                        <span className="fb"><a> <i className="fab fa-facebook-f" /></a></span>
                        <span className="twit"><a><i className="fab fa-twitter" /></a></span>
                        <span className="in"><a><i className="fab fa-linkedin-in" /></a></span>
                        <span className="pin"><a><i className="fab fa-pinterest-p" /></a></span>
                      </Col>
                    </Row>
                  </div>
                </div>
                <div className="writer-detail">
                  <div className="post_navigation">
                    <Row>
                      <Col xs={6} className="left-row text-left">
                        <Row>
                          <Col xs={12} md={2} className="text-right text-md-left d-flex justify-content-end justify-content-lg-start">
                            <a><i className="fa fa-angle-left" /></a>
                          </Col>
                          <Col xs={10} className="left-arr-d d-none d-md-block">
                            <span className="links">Previous Post</span>
                            <h5>Standard Post with a Video</h5>
                          </Col>
                        </Row>
                      </Col>
                      <Col xs={6} className="right-row text-right">
                        <Row>
                          <Col xs={10} className="right-arr-d d-none d-md-block">
                            <span className="links">Next Post</span>
                            <h5>Standard Post with a Video</h5>
                          </Col>
                          <Col xs={2}>
                            <a><i className="fa fa-angle-right" /></a>
                          </Col>
                        </Row>
                      </Col>
                    </Row>
                  </div>
                  <div className="posted_by">
                    <Row className="media">
                      <Col xs={12} lg={3}>
                        <img src={blogWriter} className="align-self-center mr-3 rounded-circle" alt="img" />
                      </Col>
                      <Col xs={12} lg={9} className="media-body mt-auto mb-auto">
                        <span>Written By</span>
                        <h5 className="mt-1 mb-1">Andria Richard</h5>
                        <p className="d-text">Maecenas sit amet purus eget ipsum elementum venenatis. Quis rutrum mi semper non.</p>
                      </Col>
                    </Row>
                  </div>
                  <div className="comment-form">
                    <div className="msg-heading"><span>Write a Message</span></div>
                    <form>
                      <Row className="my-form">
                        <Col xs={12} md={4}>
                          <input type="text" required className="form-control" placeholder="Name" />
                        </Col>
                        <Col xs={12} md={4}>
                          <input type="email" required className="form-control" placeholder="Email" />
                        </Col>
                        <Col xs={12} md={4}>
                          <input type="text" required className="form-control" placeholder="Subject" />
                        </Col>
                        <Col xs={12}>
                          <textarea className="form-control" placeholder="Message" rows={7} defaultValue={""} />
                        </Col>
                        <Col xs={12} className="text-center">
                          <Link className="btn pink-btn rounded-pill" to="/creative-startup/single-blog">Post Comment
                            <span /><span /><span /><span />
                          </Link>
                        </Col>
                      </Row>
                    </form>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={4}>
              <Row>
                <Col xs={12}>
                  <div className="side_tags">
                    <div className="search-bar">
                      <form method="get" id="searchform" action="#" role="search">
                        <label className="sr-only" htmlFor="s">Search</label>
                        <div className="input-group">
                          <input className="field form-control" id="s" name="s" type="text" placeholder="Search …" />
                          <span className="input-group-append">
                            <button className="submit btn-search" id="searchsubmit" name="submit" type="submit"><i className="fa fa-search" /></button>
                          </span>
                        </div>
                      </form>
                    </div>
                  </div>
                  <div className="cat_sec">
                    <h4 className="text-center text-lg-left">Categories</h4>
                    <ul>
                      <li><a>ART </a> <span className="dots" /> <p>2</p></li>
                      <li><a>FASHION </a> <span className="dots" /> <p>5</p></li>
                      <li><a>PHOTOGRAPHY </a> <span className="dots" /> <p>12</p></li>
                      <li><a>LIFESTYLE </a> <span className="dots" /> <p>22</p></li>
                      <li><a>MOTIVATION </a> <span className="dots" /> <p>1</p></li>
                    </ul>
                  </div>
                  <div className="popular_posts">
                    <h4 className="text-center text-lg-left">Popular Posts</h4>
                    <Row className="media-box">
                      <Col xs={5} className="box-img">
                        <img src={blogP1} alt="image" />
                      </Col>
                      <Col xs={7} className="box-detail">
                        <h2>Post With A Preview Images</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </Row>
                    <Row className="media-box">
                      <Col xs={5} className="box-img">
                        <img src={blogP2} alt="image" />
                      </Col>
                      <Col xs={7} className="box-detail">
                        <h2>Post With A Image Gallery</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </Row>
                    <Row className="media-box">
                      <Col xs={5} className="box-img">
                        <img src={blogP3} alt="image" />
                      </Col>
                      <Col xs={7} className="box-detail">
                        <h2>Post With A Slide Images</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </Row>
                  </div>
                  <div className="tags_sec">
                    <h4 className="text-center text-lg-left">Tags</h4>
                    <div className="tags text-center text-lg-left">
                      <span className="rounded-pill">AUDIO</span>
                      <span className="rounded-pill">VEDIO</span>
                      <span className="rounded-pill">BRANDINGS</span>
                      <span className="rounded-pill">GRAPHICS</span>
                      <span className="rounded-pill">FASHION</span>
                      <span className="rounded-pill">DIGITAL</span>
                      <span className="rounded-pill">SCANNING</span>
                    </div>
                  </div>
                  <div className="cat_sec">
                    <h4 className="text-center text-lg-left">Archieves</h4>
                    <ul>
                      <li><a>2 Jan , 2019 </a> <span className="dots" /> <p>2</p></li>
                      <li><a>2 Feb , 2019 </a> <span className="dots" /> <p>5</p></li>
                      <li><a>2 Mar , 2019 </a> <span className="dots" /> <p>12</p></li>
                      <li><a>2 June , 2019 </a> <span className="dots" /> <p>22</p></li>
                      <li><a>2 Aug , 2019 </a> <span className="dots" /> <p>1</p></li>
                    </ul>
                  </div>
                  <div className="advertisment">
                    <img src={blogAd} alt="image" />
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </section>;
};
export default SingleBlogView;