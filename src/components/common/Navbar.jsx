import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const IMG = '/img'

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setNavOpen(false)
  }, [location.pathname])

  return (
    <header className="header-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-3">
            <div className="site-logo">
              <Link to="/">
                <img src={`${IMG}/logo.png`} alt="" />
              </Link>
            </div>
            <div
              className="nav-switch"
              role="button"
              tabIndex={0}
              onClick={() => setNavOpen((o) => !o)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setNavOpen((o) => !o)
                }
              }}
            >
              <i className="fa fa-bars" />
            </div>
          </div>
          <div className="col-lg-9 col-md-9">
            <Link to="/login" className="site-btn header-btn">
              Login
            </Link>
            <nav className={`main-menu${navOpen ? ' nav-open' : ''}`}>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/courses">Courses</Link>
                </li>
                <li>
                  <Link to="/login">Login</Link>
                </li>
                <li>
                  <Link to="/signup">Signup</Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
