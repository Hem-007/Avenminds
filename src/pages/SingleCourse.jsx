import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../services/courseData.js'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

function PageHeader() {
  return (
    <div
      className="page-info-section set-bg"
      style={bgStyle(`${IMG}/page-bg/2.jpg`)}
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

function InstructorSection({ course }) {
  return (
    <div className="cl-item">
      <h4>The Instructor</h4>
      <p>{course.instructorBio}</p>
    </div>
  )
}

function SidebarSection({ course }) {
  return (
    <div className="col-lg-4">
      <div className="sb-widget-item">
        <h4 className="sb-w-title">Categories</h4>
        <ul>
          {course.sidebarCategories.map((cat) => (
            <li key={cat.label}>
              <Link to={cat.to}>{cat.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="sb-widget-item">
        <h4 className="sb-w-title">Search</h4>
        <form
          className="search-widget"
          onSubmit={(e) => {
            e.preventDefault()
          }}
        >
          <input type="text" placeholder="Search" />
          <button type="submit">
            <i className="fa fa-search" />
          </button>
        </form>
      </div>
    </div>
  )
}

function CourseDetailSection({ course }) {
  return (
    <>
      <div className="course-meta-area">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="course-note">{course.note}</div>
            <h3>{course.title}</h3>
            <div className="course-metas">
              <div className="course-meta">
                <div className="course-author">
                  <div
                    className="ca-pic set-bg"
                    style={bgStyle(course.authorPic)}
                  />
                  <h6>{course.teacherLabel}</h6>
                  <p>
                    {course.teacherName}
                    <span>{course.teacherRole}</span>
                  </p>
                </div>
              </div>
              <div className="course-meta">
                <div className="cm-info">
                  <h6>Category</h6>
                  <p>{course.category}</p>
                </div>
              </div>
              <div className="course-meta">
                <div className="cm-info">
                  <h6>Students</h6>
                  <p>{course.studentsLabel}</p>
                </div>
              </div>
              <div className="course-meta">
                <div className="cm-info">
                  <h6>Reviews</h6>
                  <p>
                    {course.reviewsCount} Reviews{' '}
                    <span className="rating">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <i
                          key={i}
                          className={`fa fa-star${i > course.ratingFull ? ' is-fade' : ''}`}
                        />
                      ))}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <Link to="/signup" className="site-btn price-btn">
              Price: {course.price}
            </Link>
            <Link to="/signup" className="site-btn buy-btn">
              Buy This Course
            </Link>
          </div>
        </div>
      </div>
      <img
        src={course.previewImage}
        alt=""
        className="course-preview"
      />
      <div className="row">
        <div className="col-lg-10 offset-lg-1">
          <div className="row">
            <div className="col-lg-8">
              <div className="course-list">
                <div className="cl-item">
                  <h4>Course Description</h4>
                  <p>{course.description}</p>
                </div>
                <div className="cl-item">
                  <h4>Certification</h4>
                  <p>{course.certification}</p>
                </div>
                <InstructorSection course={course} />
              </div>
            </div>
            <SidebarSection course={course} />
          </div>
        </div>
      </div>
    </>
  )
}

function RelatedCoursesSection({ items }) {
  return (
    <section className="realated-courses spad">
      <div className="course-warp">
        <h2 className="rc-title">Realated Courses</h2>
        <div className="row">
          {items.map((c) => (
            <div key={c.id} className="col-lg-3 col-md-4 col-sm-6">
              <Link
                to={`/courses/${c.id}`}
                style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
              >
                <div className="course-item">
                  <div
                    className="course-thumb set-bg"
                    style={bgStyle(c.thumb)}
                  >
                    <div className="price">Price: {c.price}</div>
                  </div>
                  <div className="course-info">
                    <div className="course-text">
                      <h5>{c.title}</h5>
                      <p>{c.text}</p>
                      <div className="students">{c.students}</div>
                    </div>
                    <div className="course-author">
                      <div
                        className="ca-pic set-bg"
                        style={bgStyle(c.authorPic)}
                      />
                      <p>
                        {c.authorName}
                        <span>{c.authorRole}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function SingleCourse() {
  const { id } = useParams()
  const course = getCourseById(id)

  return (
    <div className="single-course-page">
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

      <section className="single-course spad pb-0">
        <div className="container">
          <CourseDetailSection course={course} />
        </div>
      </section>

      <RelatedCoursesSection items={course.relatedCourses} />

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
