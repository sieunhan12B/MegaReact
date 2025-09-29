import blogB1 from '../assets/img/blogs/b1.jpg';
import blogB2 from '../assets/img/blogs/b2.jpg';
import blogB3 from '../assets/img/blogs/b3.jpg';
import blogP1 from '../assets/img/blogs/p1.jpg';
import blogP2 from '../assets/img/blogs/p2.jpg';
import blogP3 from '../assets/img/blogs/p3.jpg';
import blogAd from '../assets/img/blogs/advertisment.jpg';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const StandardBlogView = () => {
  return <section className="main">
      <div className="blog-content padding-top padding-bottom">
        <Container>
          <Row>
            <Col xs={12} lg={8} className="order-1">
              <div className="main_content text-center text-lg-left">
                <div className="single_blog">
                  <div className="single_img">
                    <img src={blogB2} alt="image" />
                  </div>
                  <div className="single_detail">
                    <p className="blog-sub-heading text-center"><span />Most flexible one page</p>
                    <h2>Post With A Preview Images</h2>
                    <span className="blog-text"><a href="#">JUNE 24, 2019</a> | BY <a href="#">MARK ANDERSON</a> | <a href="#">PHOTOGRAPHY</a>, <a href="#">MUSIC</a></span>
                    <p className="p-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Quisque vitae nibh iaculis...</p>
                    <Link className="btn green-btn rounded-pill" to="/creative-startup/single-blog">READ MORE
                      <span /><span /><span /><span />
                    </Link>
                  </div>
                </div>
                <div className="single_blog">
                  <div className="single_img">
                    <img src={blogB1} alt="image" />
                  </div>
                  <div className="single_detail">
                    <p className="blog-sub-heading text-center"><span />Most flexible one page</p>
                    <h2>Post With A Preview Images</h2>
                    <span className="blog-text"><Link to="">JUNE 24, 2019</Link> | BY <a href="#">MARK ANDERSON</a> | <a href="#">PHOTOGRAPHY</a>, <a href="#">MUSIC</a></span>
                    <p className="p-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Quisque vitae nibh iaculis...</p>
                    <Link className="btn purple-btn rounded-pill" to="/creative-startup/single-blog">READ MORE
                      <span /><span /><span /><span />
                    </Link>
                  </div>
                </div>
                <div className="single_blog">
                  <div className="single_img">
                    <img src={blogB3} alt="image" />
                  </div>
                  <div className="single_detail">
                    <p className="blog-sub-heading text-center"><span />Most flexible one page</p>
                    <h2>Post With A Preview Images</h2>
                    <span className="blog-text"><a href="#">JUNE 24, 2019</a> | BY <a href="#">MARK ANDERSON</a> | <a href="#">PHOTOGRAPHY</a>, <a href="#">MUSIC</a></span>
                    <p className="p-text">Nam ut rutrum ex, venenatis sollicitudin urna. Aliquam erat volutpat. Integer eu ipsum sem. Ut bibendum lacus vestibulum maximus suscipit. Quisque vitae nibh iaculis...</p>
                    <Link className="btn green-btn rounded-pill" to="/creative-startup/single-blog">READ MORE
                      <span /><span /><span /><span />
                    </Link>
                  </div>
                </div>
              </div>
              <nav aria-label="Page navigation example">
                <ul className="pagination justify-content-center justify-content-lg-start">
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Previous">
                      <span aria-hidden="true">«</span>
                    </a>
                  </li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link active" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                  <li className="page-item"><a className="page-link" href="#">4</a></li>
                  <li className="page-item"><a className="page-link" href="#">5</a></li>
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Next">
                      <span aria-hidden="true">»</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </Col>
            <Col xs={12} lg={8} className="side-bar order-3 order-lg-2">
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
                    <div className="media-box row">
                      <div className="col-5 box-img">
                        <img src={blogP1} alt="image" />
                      </div>
                      <Col xs={7} className="box-detail">
                        <h2>Post With A Preview Images</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </div>
                    <div className="media-box row">
                      <Col xs={5} className="box-img">
                        <img src={blogP2} alt="image" />
                      </Col>
                      <Col xs={7} className=" box-detail">
                        <h2>Post With A Image Gallery</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </div>
                    <div className="media-box row">
                      <Col xs={5} className="box-img">
                        <img src={blogP3} alt="image" />
                      </Col>
                      <Col xs={7} className="box-detail">
                        <h2>Post With A Slide Images</h2>
                        <p>July 18 , 2019 | by <span>Mark Aderson</span></p>
                      </Col>
                    </div>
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
export default StandardBlogView;