import { Link } from "react-router-dom";
import "./Dashboard.css";

const dashboardLinks = [
  {
    title: "Weather outlook",
    description:
      "See local conditions and the forecast before you decide when to plant or work.",
    path: "/weather",
    action: "Check the forecast",
    icon: "weather",
  },
  {
    title: "Crop library",
    description:
      "Compare growing needs for crops suited to farms and seasons across Kenya.",
    path: "/crops",
    action: "Explore crop guides",
    icon: "crops",
  },
  {
    title: "Planting calendar",
    description:
      "Browse indicative planting windows by crop, season and agro-ecological zone.",
    path: "/planting-calendar",
    action: "View the calendar",
    icon: "calendar",
  },
  {
    title: "My farms",
    description:
      "Keep your farm locations and growing areas together in one place.",
    path: "/farms",
    action: "Manage your farms",
    icon: "farm",
  },
  {
    title: "Planting plans",
    description:
      "Organise planned crops, planting dates, acreage and expected harvests.",
    path: "/planting-plans",
    action: "See your plans",
    icon: "plans",
  },
];

const cardIcons = {
  weather: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2" />
    </>
  ),
  crops: (
    <>
      <path d="M20.5 3.5C11 3.2 5.2 6.1 4.5 12.2c-.4 3.7 2.2 6.3 5.8 5.8 6.1-.7 9-6.5 8.7-16.2Z" />
      <path d="M3 21c3-5.3 7.1-9.2 13-13" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18m-13 4h.01M12 14h.01M16 14h.01" />
    </>
  ),
  farm: (
    <>
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M9 21v-8h6v8M3 10h18" />
    </>
  ),
  plans: (
    <>
      <path d="M8 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3" />
      <rect x="8" y="2" width="8" height="4" rx="1.5" />
      <path d="m8 13 2.5 2.5L16 10" />
    </>
  ),
};

function Dashboard() {
  return (
    <section className="dashboard">
      <div className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <span className="dashboard-eyebrow">YOUR FARM COMPANION</span>
          <h1>Good farming starts with a plan.</h1>
          <p>
            Bring weather, crop knowledge and your farm plans together to make
            more informed decisions, season after season.
          </p>
          <div className="dashboard-hero-actions">
            <Link to="/weather" className="dashboard-hero-button">
              Check local weather
              <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/planting-calendar" className="dashboard-hero-link">
              Explore planting seasons
            </Link>
          </div>
        </div>
        <div className="dashboard-hero-note">
          <span>FIELD NOTES</span>
          <strong>Plan with your local seasons in mind.</strong>
          <Link to="/planting-calendar">
            Browse the calendar <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="hero-location">
          <span className="hero-location-dot" />
          Made for growing in Kenya
        </div>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <span className="section-eyebrow">THE FARM TOOLKIT</span>
          <h2>Everything you need to plan ahead</h2>
        </div>
        <p>Choose a tool to get started</p>
      </div>

      <div className="dashboard-grid">
        {dashboardLinks.map((item, index) => (
          <article className="dashboard-card" key={item.title}>
            <div className={`dashboard-card-icon dashboard-card-icon-${index}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {cardIcons[item.icon]}
              </svg>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link to={item.path} className="dashboard-card-link">
              {item.action}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>

      <aside className="dashboard-tips">
        <span className="tips-sun" aria-hidden="true">✳</span>
        <div>
          <h2>Plan with care</h2>
          <p>
            Calendar periods are indicative, not guaranteed dates. Check local
            conditions and advice from your agricultural extension officer
            before planting.
          </p>
        </div>
        <Link to="/planting-calendar">Read calendar guidance <span aria-hidden="true">→</span></Link>
      </aside>
    </section>
  );
}

export default Dashboard;
