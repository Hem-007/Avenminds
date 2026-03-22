import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Signup.css'
import { EDUCATION_OPTIONS } from '../services/educationOptions.js'

const COURSE_OPTIONS = [
  'IT Courses',
  'Non-IT Courses',
  'Competitive Exams',
  'School Programs',
]

const ROLE_OPTIONS = ['Parent', 'Tutor', 'Student']

function generateCaptchaString() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let c = ''
  for (let i = 0; i < 6; i += 1) {
    c += chars[Math.floor(Math.random() * chars.length)]
  }
  return c
}

export default function Signup() {
  const [captchaCode, setCaptchaCode] = useState('')
  const [form, setForm] = useState({
    fname: '',
    lname: '',
    email: '',
    emailOTP: '',
    phone: '',
    phoneOTP: '',
    education: '',
    role: '',
    course: '',
    captchaInput: '',
    agreeTerms: false,
  })

  useEffect(() => {
    setCaptchaCode(generateCaptchaString())
  }, [])

  function refreshCaptcha() {
    setCaptchaCode(generateCaptchaString())
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (form.captchaInput.toUpperCase() !== captchaCode) {
      window.alert('Captcha incorrect')
      refreshCaptcha()
      return
    }
    if (!form.agreeTerms) {
      return
    }
  }

  return (
    <div className="signup-page">
      <section className="signup-section spad">
        <div className="container">
          <div className="signup-heading">
            <h2>Unlock Your Learning Journey</h2>
            <p>
              Sign up today to explore tailored courses, personalized learning
              paths, and a world of growth opportunities.
            </p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <input
                  type="text"
                  id="fname"
                  placeholder="First Name *"
                  required
                  value={form.fname}
                  onChange={(e) => handleChange('fname', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  id="lname"
                  placeholder="Last Name *"
                  required
                  value={form.lname}
                  onChange={(e) => handleChange('lname', e.target.value)}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <input
                  type="email"
                  id="email"
                  placeholder="Email Address *"
                  required
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <button
                  type="button"
                  className="site-btn"
                  onClick={() =>
                    window.alert('Email OTP will be sent via API')
                  }
                >
                  Send Email OTP
                </button>
              </div>
            </div>
            <input
              type="text"
              id="emailOTP"
              placeholder="Enter Email OTP *"
              required
              value={form.emailOTP}
              onChange={(e) => handleChange('emailOTP', e.target.value)}
            />

            <div className="row">
              <div className="col-md-6">
                <input
                  type="tel"
                  id="phone"
                  placeholder="Contact Number *"
                  required
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <button
                  type="button"
                  className="site-btn"
                  onClick={() =>
                    window.alert('Phone OTP will be sent via API')
                  }
                >
                  Send Phone OTP
                </button>
              </div>
            </div>
            <input
              type="text"
              id="phoneOTP"
              placeholder="Enter Phone OTP *"
              required
              value={form.phoneOTP}
              onChange={(e) => handleChange('phoneOTP', e.target.value)}
            />

            <select
              id="education"
              required
              value={form.education}
              onChange={(e) => handleChange('education', e.target.value)}
            >
              <option value="">Select Education Qualification *</option>
              {EDUCATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <select
              id="role"
              required
              value={form.role}
              onChange={(e) => handleChange('role', e.target.value)}
            >
              <option value="">Select Your Role *</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <div className="register-block">
              <h3>Course selection</h3>
              <select
                id="course"
                required
                value={form.course}
                onChange={(e) => handleChange('course', e.target.value)}
              >
                <option value="">Select Course *</option>
                {COURSE_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <label style={{ display: 'block', marginBottom: '16px' }}>
              <input
                type="checkbox"
                required
                checked={form.agreeTerms}
                onChange={(e) => handleChange('agreeTerms', e.target.checked)}
              />{' '}
              I agree to the{' '}
              <Link to="/terms">Terms & Conditions</Link> and{' '}
              <Link to="/privacy">Privacy Policy</Link>
            </label>

            <div className="row align-items-center mb-3">
              <div className="col-md-4">
                <div id="captcha">{captchaCode}</div>
              </div>
              <div className="col-md-4 captcha-controls">
                <button
                  type="button"
                  className="site-btn"
                  onClick={refreshCaptcha}
                >
                  Refresh Captcha
                </button>
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  id="captchaInput"
                  placeholder="Enter Captcha *"
                  required
                  value={form.captchaInput}
                  onChange={(e) => handleChange('captchaInput', e.target.value)}
                />
              </div>
            </div>

            <button className="site-btn mt-4" type="submit">
              Create Account
            </button>
          </form>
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
