import { Link } from 'react-router-dom'

const IMG = '/img'

function bgStyle(url) {
  return { backgroundImage: `url(${url})` }
}

export default function About() {
  return (
    <>
      <div
        className="page-info-section set-bg"
        style={bgStyle(`${IMG}/page-bg/1.jpg`)}
      >
        <div className="container">
          <div className="site-breadcrumb">
            <Link to="/">Home</Link>
            <span>About Us</span>
          </div>
        </div>
      </div>

      <section className="about-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="section-title">
                <h2>About AvenMinds</h2>
              </div>
              <p>
                AvenMinds is an <strong>advanced Ed-Tech company</strong> committed
                to empowering learners at every stage of their academic and
                professional journey. We support school students, college students,
                graduates, and working professionals by providing high-quality
                education, skill-based training, and career-oriented learning
                pathways.
              </p>
              <p>
                Our programs cover a wide range of <strong>IT and Non-IT courses</strong>
                , designed to meet current industry demands. At AvenMinds, we
                don’t just focus on learning—we focus on{' '}
                <strong>career transformation</strong> through structured training,
                mentorship, and <strong>100% placement support</strong> based on
                each learner’s preferred role and target company.
              </p>
            </div>
            <div className="col-lg-6">
              <img
                src={`${IMG}/about.jpg`}
                alt="About AvenMinds"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section spad">
        <div className="container">
          <div className="section-title text-center">
            <h2>Why Choose AvenMinds?</h2>
            <p>Learning that goes beyond classrooms and transforms careers</p>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 feature-item">
              <div className="feature-icon">
                <i className="fa fa-graduation-cap" />
              </div>
              <div className="feature-text">
                <h5>Inclusive Learning</h5>
                <p>
                  We support learners from school level to professionals, offering
                  flexible and personalized learning paths.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 feature-item">
              <div className="feature-icon">
                <i className="fa fa-briefcase" />
              </div>
              <div className="feature-text">
                <h5>Career & Placement Support</h5>
                <p>
                  Role-based training with resume building, mock interviews, and
                  placement assistance.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 feature-item">
              <div className="feature-icon">
                <i className="fa fa-line-chart" />
              </div>
              <div className="feature-text">
                <h5>Industry-Relevant Skills</h5>
                <p>
                  Courses aligned with real-world industry requirements and emerging
                  technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section spad pt-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <h2>Competitive Exams & Academic Support</h2>
              </div>
              <p>
                In addition to professional courses, AvenMinds actively supports
                aspirants preparing for{' '}
                <strong>
                  government exams, college entrance exams, and other competitive
                  examinations
                </strong>
                . Our structured preparation programs focus on concept clarity, exam
                strategies, and confidence building to help students achieve academic
                and career success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="banner-section spad">
        <div className="container">
          <div className="section-title mb-0 pb-2">
            <h2>Join Our Community</h2>
            <p>
              Be part of AvenMinds and take the next step toward skill development,
              career growth, and long-term success with expert guidance and trusted
              support.
            </p>
          </div>
          <div className="text-center pt-5">
            <Link to="/signup" className="site-btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
