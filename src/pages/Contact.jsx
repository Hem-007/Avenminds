import { Link } from 'react-router-dom'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

export default function Contact() {
  return (
    <>
      <div
        className="page-info-section set-bg"
        style={bgStyle(`${IMG}/page-bg/4.jpg`)}
      >
        <div className="container">
          <div className="site-breadcrumb">
            <Link to="/">Home</Link>
            <span>Contact</span>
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

      <section className="contact-page spad pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="contact-form-warp">
                <div className="section-title text-white text-left">
                  <h2>Get in Touch</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                    malesuada lorem maximus mauris scelerisque, at rutrum nulla
                    dictum. Ut ac ligula sapien.{' '}
                  </p>
                </div>
                <form
                  className="contact-form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input type="text" placeholder="Your Name" />
                  <input type="text" placeholder="Your E-mail" />
                  <input type="text" placeholder="Subject" />
                  <textarea placeholder="Message" />
                  <button type="submit" className="site-btn">
                    Sent Message
                  </button>
                </form>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="contact-info-area">
                <div className="section-title text-left p-0">
                  <h2>Contact Info</h2>
                  <p>
                    Donec malesuada lorem maximus mauris scelerisque, at rutrum
                    nulla dictum. Ut ac ligula sapien. Suspendi sse cursus faucibus
                    finibus.
                  </p>
                </div>
                <div className="phone-number">
                  <span>Direct Line</span>
                  <h2>+53 345 7953 32453</h2>
                </div>
                <ul className="contact-list">
                  <li>
                    1481 Creekside Lane <br />
                    Avila Beach, CA 931
                  </li>
                  <li>+53 345 7953 32453</li>
                  <li>yourmail@gmail.com</li>
                </ul>
                <div className="social-links">
                  <a href="#">
                    <i className="fa fa-pinterest" />
                  </a>
                  <a href="#">
                    <i className="fa fa-facebook" />
                  </a>
                  <a href="#">
                    <i className="fa fa-twitter" />
                  </a>
                  <a href="#">
                    <i className="fa fa-dribbble" />
                  </a>
                  <a href="#">
                    <i className="fa fa-behance" />
                  </a>
                  <a href="#">
                    <i className="fa fa-linkedin" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div id="map-canvas" />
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
