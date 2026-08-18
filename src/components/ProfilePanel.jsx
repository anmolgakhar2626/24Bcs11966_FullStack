import { useUser } from '../context/StudentContext'

export default function ProfilePanel() {
  const user = useUser()

  return (
    <section className="profile-panel">
      <h2>Student Details</h2>
      <div className="detail-row">
        <span className="label">Name:</span>
        <span>{user.name}</span>
      </div>
      <div className="detail-row">
        <span className="label">Email:</span>
        <span>{user.email}</span>
      </div>
      <div className="detail-row">
        <span className="label">Year:</span>
        <span>{user.year}</span>
      </div>
    </section>
  )
}
