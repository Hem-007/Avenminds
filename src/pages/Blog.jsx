import { Link } from 'react-router-dom'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

export default function Blog() {
  return (
    <>
      <div
        className="page-info-section set-bg"
        style={bgStyle(`${IMG}/page-bg/3.jpg`)}
      >
        <div className="container">
          <div className="site-breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
          </div>
        </div>
      </div>

      <section className="search-section ss-other-page">
        <div className="container">
          <div className="search-warp">
            <div className="section-title text-white">
              <h2>
                <span>Search your course</span>
              </h2>
            </div>
            <div className="row">
              <div className="col-lg-10 offset-lg-1">
                <form
                  className="course-search-form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input type="text" placeholder="Course" />
                  <input type="text" className="last-m" placeholder="Category" />
                  <button type="submit" className="site-btn btn-dark">
                    Search Couse
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-page spad pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-9">
              <div className="blog-post">
                <img src={`${IMG}/blog/1.jpg`} alt="" />
                <h3>How to create the perfect resume</h3>
                <div className="blog-metas">
                  <div className="blog-meta author">
                    <div
                      className="post-author set-bg"
                      style={bgStyle(`${IMG}/authors/1.jpg`)}
                    />
                    <Link to="/blog">James Smith</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/courses">Development</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">June 12, 2018</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">2 Comments</Link>
                  </div>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et
                  nunc eu efficitur. Sed ligula nulla, molestie quis ligula in,
                  eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie,
                  massa nisl posuere ipsum, ut vulputate mauris ligula a metus.
                  Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet
                  tristique. Integer et pellentesque urna.{' '}
                </p>
                <Link to="/blog" className="site-btn readmore">
                  Read More
                </Link>
              </div>

              <div className="blog-post">
                <img src={`${IMG}/blog/2.jpg`} alt="" />
                <h3>5 Tips to make money from home</h3>
                <div className="blog-metas">
                  <div className="blog-meta author">
                    <div
                      className="post-author set-bg"
                      style={bgStyle(`${IMG}/authors/2.jpg`)}
                    />
                    <Link to="/blog">James Smith</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/courses">Development</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">June 12, 2018</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">2 Comments</Link>
                  </div>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et
                  nunc eu efficitur. Sed ligula nulla, molestie quis ligula in,
                  eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie,
                  massa nisl posuere ipsum, ut vulputate mauris ligula a metus.
                  Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet
                  tristique. Integer et pellentesque urna.{' '}
                </p>
                <Link to="/blog" className="site-btn readmore">
                  Read More
                </Link>
              </div>

              <div className="blog-post">
                <img src={`${IMG}/blog/3.jpg`} alt="" />
                <h3>Why choose an online course?</h3>
                <div className="blog-metas">
                  <div className="blog-meta author">
                    <div
                      className="post-author set-bg"
                      style={bgStyle(`${IMG}/authors/3.jpg`)}
                    />
                    <Link to="/blog">James Smith</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/courses">Development</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">June 12, 2018</Link>
                  </div>
                  <div className="blog-meta">
                    <Link to="/blog">2 Comments</Link>
                  </div>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et
                  nunc eu efficitur. Sed ligula nulla, molestie quis ligula in,
                  eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie,
                  massa nisl posuere ipsum, ut vulputate mauris ligula a metus.
                  Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet
                  tristique. Integer et pellentesque urna.{' '}
                </p>
                <Link to="/blog" className="site-btn readmore">
                  Read More
                </Link>
              </div>
              <div className="site-pagination">
                <span className="active">01.</span>
                <Link to="/blog">02.</Link>
                <Link to="/blog">03</Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-5 col-sm-9 sidebar">
              <div className="sb-widget-item">
                <form
                  className="search-widget"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input type="text" placeholder="Search" />
                  <button type="submit">
                    <i className="fa fa-search" />
                  </button>
                </form>
              </div>
              <div className="sb-widget-item">
                <h4 className="sb-w-title">Categories</h4>
                <ul>
                  <li>
                    <Link to="/courses">Developement</Link>
                  </li>
                  <li>
                    <Link to="/blog">Social Media</Link>
                  </li>
                  <li>
                    <Link to="/blog">Press</Link>
                  </li>
                  <li>
                    <Link to="/blog">Events & Lifestyle</Link>
                  </li>
                  <li>
                    <Link to="/blog">Uncategorizes</Link>
                  </li>
                </ul>
              </div>
              <div className="sb-widget-item">
                <h4 className="sb-w-title">Archives</h4>
                <ul>
                  <li>
                    <Link to="/blog">February 2018</Link>
                  </li>
                  <li>
                    <Link to="/blog">March 2018</Link>
                  </li>
                  <li>
                    <Link to="/blog">April 2018</Link>
                  </li>
                  <li>
                    <Link to="/blog">May 2018</Link>
                  </li>
                  <li>
                    <Link to="/blog">June 2018</Link>
                  </li>
                </ul>
              </div>
              <div className="sb-widget-item">
                <h4 className="sb-w-title">Archives</h4>
                <div className="tags">
                  <Link to="/blog">education</Link>
                  <Link to="/courses">courses</Link>
                  <Link to="/courses">development</Link>
                  <Link to="/courses">design</Link>
                  <Link to="/blog">on line courses</Link>
                  <Link to="/blog">wp</Link>
                  <Link to="/blog">html5</Link>
                  <Link to="/blog">music</Link>
                </div>
              </div>
              <div className="sb-widget-item">
                <div className="add">
                  <Link to="/courses">
                    <img src={`${IMG}/add.jpg`} alt="" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="banner-section spad">
        <div className="container">
          <div className="section-title mb-0 pb-2">
            <h2>Join Our Community Now!</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
              malesuada lorem maximus mauris scelerisque, at rutrum nulla dictum. Ut
              ac ligula sapien. Suspendisse cursus faucibus finibus.
            </p>
          </div>
          <div className="text-center pt-5">
            <Link to="/signup" className="site-btn">
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
