import "./Header.css";

function Header() {
  return (
    <header className="top-header">

      <div className="banner">
        {/* Logo */}
        <div className="logo">
          N
        </div>

        <div>
          <h1>NETRA</h1>
          <p>ROBOT MISSION CONTROL</p>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="navbar">
        <a href="#">Dashboard</a>
        <a href="#">Telemetry</a>
        <a href="#">Fleet</a>
        <a href="#">Alerts</a>
      </nav>

      {/* System time */}
      <div className="system-time">
        <span className="online-dot"></span>
        <span>SYSTEM ONLINE</span>
        <strong id="clock">--:--:--</strong>
      </div>

      <div className="Dispatch-button">
        <button>+ DISPATCH MISSION</button>
      </div>

    </header>
  );
}

export default Header;