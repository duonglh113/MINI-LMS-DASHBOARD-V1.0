import './Settings.css'

export default function Settings() {
  return (
    <div className="settings">
      <h2 className="settings__title">Settings</h2>

      <div className="settings__section">
        <h3>Notifications</h3>
        <div className="settings__row">
          <span>Email notifications</span>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle__slider" />
          </label>
        </div>
        <div className="settings__row">
          <span>Push notifications</span>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle__slider" />
          </label>
        </div>
      </div>

      <div className="settings__section">
        <h3>Preferences</h3>
        <div className="settings__row">
          <span>Language</span>
          <select className="settings__select">
            <option>English</option>
            <option>Vietnamese</option>
          </select>
        </div>
        <div className="settings__row">
          <span>Theme</span>
          <select className="settings__select">
            <option>Dark</option>
            <option>Light</option>
          </select>
        </div>
      </div>
    </div>
  )
}