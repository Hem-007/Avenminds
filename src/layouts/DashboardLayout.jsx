import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar.jsx'
import Topbar from '../components/common/Topbar.jsx'
import '../styles/dashboard.css'

const TOPBAR_BY_PATH = {
  '/dashboard/student': {
    title: 'Welcome, Student',
    subtitle: 'Empowering Your Academic Growth',
    badge: 'Student Panel',
  },
  '/dashboard/tutor': {
    title: 'Welcome, Tutor',
    subtitle: 'Shaping Future Leaders',
    badge: 'Tutor Panel',
  },
  '/dashboard/parent': {
    title: 'Welcome, Parent',
    subtitle: 'Tracking Your Child’s Academic Journey',
    badge: 'Parent Panel',
  },
}

export default function DashboardLayout() {
  const location = useLocation()
  const topbar =
    TOPBAR_BY_PATH[location.pathname] ?? TOPBAR_BY_PATH['/dashboard/student']

  return (
    <div className="dashboard-body">
      <div className="dashboard">
        <Sidebar />
        <div className="main">
          <Topbar
            title={topbar.title}
            subtitle={topbar.subtitle}
            badge={topbar.badge}
          />
          <Outlet />
        </div>
      </div>
    </div>
  )
}
