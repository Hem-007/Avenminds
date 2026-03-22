import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import Home from '../pages/Home.jsx'
import Courses from '../pages/Courses.jsx'
import SingleCourse from '../pages/SingleCourse.jsx'
import Login from '../pages/Login.jsx'
import Signup from '../pages/Signup.jsx'
import About from '../pages/About.jsx'
import Blog from '../pages/Blog.jsx'
import Contact from '../pages/Contact.jsx'
import PrivacyPolicy from '../pages/PrivacyPolicy.jsx'
import Terms from '../pages/Terms.jsx'
import StudentDashboard from '../pages/dashboard/StudentDashboard.jsx'
import TutorDashboard from '../pages/dashboard/TutorDashboard.jsx'
import ParentDashboard from '../pages/dashboard/ParentDashboard.jsx'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<SingleCourse />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="student" replace />} />
          <Route path="student" element={<StudentDashboard />} />
          <Route path="tutor" element={<TutorDashboard />} />
          <Route path="parent" element={<ParentDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
