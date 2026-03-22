import { useState } from 'react'
import { Link } from 'react-router-dom'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

const COURSES_DATA = [
  {
    id: 1,
    category: 'finance',
    thumb: `${IMG}/courses/1.jpg`,
    price: '$15',
    title: 'Art & Crafts',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/1.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 2,
    category: 'design',
    thumb: `${IMG}/courses/2.jpg`,
    price: '$15',
    title: 'IT Development',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/2.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 3,
    category: 'web',
    thumb: `${IMG}/courses/3.jpg`,
    price: '$15',
    title: 'Graphic Design',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/3.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 4,
    category: 'photo',
    thumb: `${IMG}/courses/4.jpg`,
    price: '$15',
    title: 'IT Development',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/4.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 5,
    category: 'finance',
    thumb: `${IMG}/courses/5.jpg`,
    price: '$15',
    title: 'IT Development',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/5.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 6,
    category: 'design',
    thumb: `${IMG}/courses/6.jpg`,
    price: '$15',
    title: 'Socia Media',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/6.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 7,
    category: 'web',
    thumb: `${IMG}/courses/7.jpg`,
    price: '$15',
    title: 'IT Development',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/7.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
  {
    id: 8,
    category: 'photo',
    thumb: `${IMG}/courses/8.jpg`,
    price: '$15',
    title: 'HTML 5',
    text: 'Lorem ipsum dolor sit amet, consectetur',
    students: '120 Students',
    authorPic: `${IMG}/authors/8.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
  },
]

const FEATURED_COURSES = [
  {
    id: 9,
    thumb: `${IMG}/courses/f-1.jpg`,
    price: '$15',
    title: 'HTNL5 & CSS For Begginers',
    text: 'Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet tristique. Integer et pellentesque urna',
    students: '120 Students',
    authorPic: `${IMG}/authors/1.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
    layout: 'offset',
  },
  {
    id: 10,
    thumb: `${IMG}/courses/f-2.jpg`,
    price: '$15',
    title: 'HTNL5 & CSS For Begginers',
    text: 'Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet tristique. Integer et pellentesque urna',
    students: '120 Students',
    authorPic: `${IMG}/authors/2.jpg`,
    authorName: 'William Parker, ',
    authorRole: 'Developer',
    layout: 'default',
  },
]

const FILTER_OPTIONS = [
  { key: 'all', label: 'All', dataFilter: 'all' },
  { key: 'finance', label: 'Finance', dataFilter: '.finance' },
  { key: 'design', label: 'Design', dataFilter: '.design' },
  { key: 'web', label: 'Web Development', dataFilter: '.web' },
  { key: 'photo', label: 'Photography', dataFilter: '.photo' },
]

function PageHeader() {
  return (
    <div
      className="page-info-section set-bg"
      style={bgStyle(`${IMG}/page-bg/1.jpg`)}
    >
      <div className="container">
        <div className="site-breadcrumb">
          <Link to="/">Home</Link>
          <span>Courses</span>
        </div>
      </div>
    </div>
  )
}

function FilterSection({ activeFilter, onFilterChange }) {
  return (
    <ul className="course-filter controls">
      {FILTER_OPTIONS.map((opt) => (
        <li
          key={opt.key}
          className={`control${
            activeFilter === opt.key ? ' mixitup-control-active' : ''
          }`}
          data-filter={opt.dataFilter}
          onClick={() => onFilterChange(opt.key)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onFilterChange(opt.key)
            }
          }}
          tabIndex={0}
          role="button"
        >
          {opt.label}
        </li>
      ))}
    </ul>
  )
}

function CourseGrid({ courses }) {
  return (
    <>
      <div className="row course-items-area">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`mix col-lg-3 col-md-4 col-sm-6 ${course.category}`}
          >
            <Link
              to={`/courses/${course.id}`}
              style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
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
            </Link>
          </div>
        ))}
      </div>
      <div className="featured-courses">
        {FEATURED_COURSES.map((fc) => (
          <Link
            key={fc.id}
            to={`/courses/${fc.id}`}
            className="featured-course course-item"
            style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
          >
            <div
              className="course-thumb set-bg"
              style={bgStyle(fc.thumb)}
            >
              <div className="price">Price: {fc.price}</div>
            </div>
            <div className="row">
              <div
                className={
                  fc.layout === 'offset'
                    ? 'col-lg-6 offset-lg-6 pl-0'
                    : 'col-lg-6 pr-0'
                }
              >
                <div className="course-info">
                  <div className="course-text">
                    <div className="fet-note">Featured Course</div>
                    <h5>{fc.title}</h5>
                    <p>{fc.text}</p>
                    <div className="students">{fc.students}</div>
                  </div>
                  <div className="course-author">
                    <div
                      className="ca-pic set-bg"
                      style={bgStyle(fc.authorPic)}
                    />
                    <p>
                      {fc.authorName}
                      <span>{fc.authorRole}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleCourses =
    activeFilter === 'all'
      ? COURSES_DATA
      : COURSES_DATA.filter((c) => c.category === activeFilter)

  return (
    <div className="courses-page">
      <PageHeader />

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
                <form className="course-search-form">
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

      <section className="course-section spad pb-0">
        <div className="course-warp">
          <FilterSection
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          <CourseGrid courses={visibleCourses} />
        </div>
      </section>

      <section className="banner-section spad">
        <div className="container">
          <div className="section-title mb-0 pb-2">
            <h2>Join Our Community Now!</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
              malesuada lorem maximus mauris scelerisque, at rutrum nulla dictum.
              Ut ac ligula sapien. Suspendisse cursus faucibus finibus.
            </p>
          </div>
          <div className="text-center pt-5">
            <Link to="/signup" className="site-btn">
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
