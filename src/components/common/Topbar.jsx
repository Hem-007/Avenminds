export default function Topbar({ title = 'Welcome', subtitle, badge = 'Panel' }) {
  return (
    <div className="top-bar">
      <div>
        <h1>{title}</h1>
        {subtitle ? <div className="small-text">{subtitle}</div> : null}
      </div>
      <div className="profile-box">{badge}</div>
    </div>
  )
}
