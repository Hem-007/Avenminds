import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>AvenMinds</h2>
      <ul>
        <li>
          <NavLink to="/dashboard/student">Student</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/tutor">Tutor</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/parent">Parent</NavLink>
        </li>
        <li>
          <NavLink to="/courses">Courses</NavLink>
        </li>
        <li>
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              color: 'inherit',
              font: 'inherit',
              cursor: 'pointer',
              padding: 0,
              width: '100%',
              textAlign: 'left',
            }}
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  )
}
