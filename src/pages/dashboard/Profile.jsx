import './Profile.css'

export default function Profile() {
  return (
    <div className="profile">
      <h2 className="profile__title">My Profile</h2>

      <div className="profile__card">
        <div className="profile__avatar">
          <span>👤</span>
        </div>
        <div className="profile__info">
          <h3>Alex Johnson</h3>
          <p>alex.johnson@example.com</p>
          <span className="profile__role">Full-Stack Developer</span>
        </div>
      </div>

      <div className="profile__details">
        <div className="detail-item">
          <span className="detail-item__label">Member Since</span>
          <span className="detail-item__value">January 2025</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__label">Completed Courses</span>
          <span className="detail-item__value">3</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__label">Certificates Earned</span>
          <span className="detail-item__value">3</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__label">Learning Hours</span>
          <span className="detail-item__value">124 hours</span>
        </div>
      </div>
    </div>
  )
}