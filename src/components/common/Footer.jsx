import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer-section spad pb-0">
      <div className="footer-top">
        <div className="footer-warp">
          <div className="row">
            <div className="widget-item">
              <h4>Contact Info</h4>
              <ul className="contact-list">
                <li>
                  1/101, Kavarai Street, Latteri
                  <br />
                  Vellore
                </li>
                <li>+91-8248802124</li>
                <li>office@avenminds.com</li>
              </ul>
            </div>
            <div className="widget-item">
              <h4>Engeneering</h4>
              <ul>
                <li>
                  <Link to="/">Applied Studies</Link>
                </li>
                <li>
                  <Link to="/">Computer Engeneering</Link>
                </li>
                <li>
                  <Link to="/">Software Engeneering</Link>
                </li>
                <li>
                  <Link to="/">Informational Engeneering</Link>
                </li>
                <li>
                  <Link to="/">System Engeneering</Link>
                </li>
              </ul>
            </div>
            <div className="widget-item">
              <h4>Programming</h4>
              <ul>
                <li>
                  <Link to="/">Phython Programmingies</Link>
                </li>
                <li>
                  <Link to="/">Java Programming</Link>
                </li>
                <li>
                  <Link to="/">C/C++ Programming</Link>
                </li>
                <li>
                  <Link to="/">SQL/NoSQL Database</Link>
                </li>
                <li>
                  <Link to="/">Network Administration</Link>
                </li>
              </ul>
            </div>
            <div className="widget-item">
              <h4>Non-IT & Business</h4>
              <ul>
                <li>
                  <Link to="/">Human Resources</Link>
                </li>
                <li>
                  <Link to="/">Marketing & Sales</Link>
                </li>
                <li>
                  <Link to="/">Accounts & Finance</Link>
                </li>
                <li>
                  <Link to="/">Supply Chain & Logistics</Link>
                </li>
                <li>
                  <Link to="/">Photography & Videography</Link>
                </li>
              </ul>
            </div>
            <div className="widget-item">
              <h4>Newsletter</h4>
              <form
                className="footer-newslatter"
                onSubmit={(e) => e.preventDefault()}
              >
                <input type="email" placeholder="E-mail" />
                <button type="submit" className="site-btn">
                  Subscribe
                </button>
                <p>*No noise. Just value.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <ul className="footer-menu">
          <li>
            <Link to="/terms">Terms & Conditions</Link>
          </li>
          <li>
            <Link to="/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link to="/signup">Register</Link>
          </li>
        </ul>
        <div className="copyright">
          <a
            target="_blank"
            href="https://www.templateshub.net"
            rel="noreferrer"
          >
            © 2026 AvenMinds. All rights reserved.
          </a>
        </div>
      </div>
    </footer>
  )
}
