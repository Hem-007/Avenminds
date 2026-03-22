import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

function HeroSection() {
  const navigate = useNavigate()
  return (
    <section className="hero-section set-bg" style={bgStyle(`${IMG}/bg.jpg`)}>
      <div className="container">
        <div className="hero-text text-white">
          <h2>Next-Gen Learning Today</h2>
          <p>
            &quot;Adaptive, interest-driven learning experiences empowering learners
            at every stage to build their future with clarity and purpose.&quot;
          </p>
        </div>
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                navigate('/signup')
              }}
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="form-control"
              />
              <input
                type="email"
                name="email"
                placeholder="Your E-mail"
                required
                className="form-control"
              />
              <button type="submit" className="site-btn signup-btn">
                Sign Up Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const CATEGORIES = [
  {
    image: `${IMG}/Frontend.png`,
    title: 'Frontend Development',
    text: 'Industry-oriented IT courses designed to build practical skills and career readiness.',
    topics: '120 Topics',
  },
  {
    image: `${IMG}/Webdesign.png`,
    title: 'Web Design',
    text: 'Modern web design solutions crafted for performance, usability, and visual appeal.',
    topics: '70 Topics',
  },
  {
    image: `${IMG}/Android.png`,
    title: 'Android & Application Development',
    text: 'Scalable Android and application development tailored for performance, security, and growth.',
    topics: '55 Topics',
  },
  {
    image: `${IMG}/Cloud.png`,
    title: 'Cloud Computing',
    text: 'Cloud services that help you store, manage, and scale your business efficiently.',
    topics: '40 Topics',
  },
  {
    image: `${IMG}/Blockchain.png`,
    title: 'Blockchain Development',
    text: 'Secure and decentralized blockchain solutions built for transparency and trust.',
    topics: '220 Topics',
  },
  {
    image: `${IMG}/IOT.png`,
    title: 'Internet of Things (IoT)',
    text: 'Intelligent IoT solutions that connect devices, data, and systems seamlessly.',
    topics: '25 Topics',
  },
]

function CategoriesSection() {
  return (
    <section className="categories-section spad">
      <div className="container">
        <div className="section-title">
          <h2>Our Course Categories</h2>
          <p>
            Explore a wide range of thoughtfully designed course categories, each crafted
            to help learners build relevant skills, deepen knowledge, and progress
            confidently toward their goals.
          </p>
        </div>
        <div className="row">
          {CATEGORIES.map((cat) => (
            <div key={cat.title} className="col-lg-4 col-md-6">
              <div className="categorie-item">
                <div
                  className="ci-thumb set-bg"
                  style={bgStyle(cat.image)}
                />
                <div className="ci-text">
                  <h5>{cat.title}</h5>
                  <p>{cat.text}</p>
                  <span>{cat.topics}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FILTERS = [
  { id: 'all', label: 'All', filter: 'all' },
  { id: 'finance', label: 'Finance', filter: 'finance' },
  { id: 'design', label: 'Design', filter: 'design' },
  { id: 'web', label: 'Web Development', filter: 'web' },
  { id: 'photo', label: 'Photography', filter: 'photo' },
]

const COURSES = [
  {
    filter: 'finance',
    thumb: `${IMG}/courses/1.jpg`,
    price: '$25',
    title: 'Network Administration ',
    text: 'Learn to manage, monitor, and maintain modern computer networks effectively.',
    students: '120 Students',
    authorPic: `${IMG}/authors/1.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'design',
    thumb: `${IMG}/courses/2.jpg`,
    price: '$25',
    title: 'IT Development',
    text: 'SAP (Various Modules)',
    students: '120 Students',
    authorPic: `${IMG}/authors/2.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'web',
    thumb: `${IMG}/courses/3.jpg`,
    price: '$25',
    title: 'Graphic Design',
    text: 'Visual designs that bring brands, stories, and ideas to life.',
    students: '120 Students',
    authorPic: `${IMG}/authors/3.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'photo',
    thumb: `${IMG}/courses/4.jpg`,
    price: '$25',
    title: 'Software Testing & QA',
    text: 'Learn manual and automation testing with real-time projects and industry best practices.',
    students: '120 Students',
    authorPic: `${IMG}/authors/4.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'finance',
    thumb: `${IMG}/courses/5.jpg`,
    price: '$25',
    title: 'AR/VR Development',
    text: 'Immersive AR and VR solutions designed to create engaging and interactive digital experiences.',
    students: '120 Students',
    authorPic: `${IMG}/authors/5.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'design',
    thumb: `${IMG}/courses/6.jpg`,
    price: '$25',
    title: 'Socia Media',
    text: 'Learn social media management, content strategy, and platform growth techniques.',
    students: '120 Students',
    authorPic: `${IMG}/authors/6.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'web',
    thumb: `${IMG}/courses/7.jpg`,
    price: '$25',
    title: 'Cooud Security',
    text: 'Advanced cloud security solutions to protect data, applications, and infrastructure.',
    students: '120 Students',
    authorPic: `${IMG}/authors/7.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
  {
    filter: 'photo',
    thumb: `${IMG}/courses/8.jpg`,
    price: '$25',
    title: 'Ethical AI & Respoonsible Tech',
    text: 'Ethical AI solutions designed to ensure fairness, transparency, and accountability in technology.',
    students: '120 Students',
    authorPic: `${IMG}/authors/8.jpg`,
    authorName: 'Kishore Anandan, ',
    authorRole: 'Developer',
  },
]

function CourseSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visible = COURSES.filter(
    (c) => activeFilter === 'all' || c.filter === activeFilter
  )

  return (
    <section className="course-section spad">
      <div className="container">
        <div className="section-title mb-0">
          <h2>Featured Courses</h2>
          <p>
            Handpicked courses that combine quality learning, hands-on practice, and career
            growth.
          </p>
        </div>
      </div>
      <div className="course-warp">
        <ul className="course-filter controls">
          {FILTERS.map((f) => (
            <li
              key={f.id}
              className={`control${
                activeFilter === f.filter ? ' active mixitup-control-active' : ''
              }`}
              role="presentation"
              onClick={() => setActiveFilter(f.filter)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveFilter(f.filter)
                }
              }}
              tabIndex={0}
            >
              {f.label}
            </li>
          ))}
        </ul>
        <div className="row course-items-area">
          {visible.map((course) => (
            <div
              key={course.title + course.thumb}
              className={`mix col-lg-3 col-md-4 col-sm-6 ${course.filter}`}
            >
              <div className="course-item">
                <div
                  className="course-thumb set-bg"
                  style={bgStyle(course.thumb)}
                >
                  <div className="price">Price: {course.price}</div>
                </div>
                <div className="course-info">
                  <div className="course-text">
                    <h5>{course.title}</h5>
                    <p>{course.text}</p>
                    <div className="students">{course.students}</div>
                  </div>
                  <div className="course-author">
                    <div
                      className="ca-pic set-bg"
                      style={bgStyle(course.authorPic)}
                    />
                    <p>
                      {course.authorName}
                      <span>{course.authorRole}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SearchSection() {
  return (
    <section className="search-section">
      <div className="container">
        <div className="search-warp">
          <div className="section-title text-white">
            <h2>Search your course</h2>
          </div>
          <div className="row">
            <div className="col-md-10 offset-md-1">
              <form className="course-search-form">
                <input type="text" placeholder="Course" />
                <input type="text" className="last-m" placeholder="Category" />
                <button type="submit" className="site-btn">
                  Search Couse
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <CategoriesSection />
      <SearchSection />
      <CourseSection />
    </div>
  )
}
