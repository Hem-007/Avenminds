import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Login.css'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <div className="login-page">
      <div
        className="page-info-section set-bg"
        style={bgStyle(`${IMG}/page-bg/4.jpg`)}
      >
        <div className="container">
          <div className="site-breadcrumb">
            <Link to="/">Home</Link>
            <span>Login</span>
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
                  <input
                    type="text"
                    className="last-m"
                    placeholder="Category"
                  />
                  <button type="submit" className="site-btn btn-dark">
                    Search Couse
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-page spad pb-0 login-section">
        <div className="container">
          <div className="login-form-wrap">
            <div className="contact-form-warp">
              <div className="section-title text-white text-left">
                <h2>Login</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  malesuada lorem maximus mauris scelerisque, at rutrum nulla
                  dictum. Ut ac ligula sapien.
                </p>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Your E-mail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className="site-btn">
                  Login
                </button>
              </form>
              <p style={{ marginTop: '16px', textAlign: 'center' }}>
                <Link to="/signup">Create an account</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-section spad pb-0">
        <div className="footer-bottom">
          <div className="footer-warp text-center">
            <div className="copyright">© 2026 AvenMinds. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
