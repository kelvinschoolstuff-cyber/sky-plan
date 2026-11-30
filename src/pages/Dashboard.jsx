import { Link } from "react-router-dom";
import "./Dashboard.css";

const dashboardLinks = [
  {
    title: "Weather-Forecast",
    description:
      "Check current weather conditions and upcoming forecasts to help plan farm activities.",
    path: "/weather",
    action: "View weather",
  },

  {
    title: "Crop Information",
    description:
      "Explore growing durations, soil requirements, rainfall needs and crop management practices.",
    path: "/crops",
    action: "Explore crops",
  },

  {
    title: "Planting Calendar ",
    description:
      "Review crop planting periods and seasonal guidance for different growing areas",
    path: "/planting-calendar",
    action: "View calendar",
  },

  {
    title: "My Farms",
    description:
      "Register your Farms and manage their locations and agroecological zones.",
    path: "/farms",
    action: "Manage Farms",
  },

  {
    title: "Planting Plans",
    description: "Create and manage planting plans for your registered farms.",
    path: "/planting-plans",
    action: "Manage plans",
  },
];

function Dashboard() {
  return (
    <section className="dashboard">
      <div className="dashboard-hero">
        <span className="dashboard-eyebrow">YOUR FARM COMPANION</span>
        <h2>Welcome to Agricast</h2>
        <p>
          Make more informed farming decisions with weather forecasts, crop
          information and planting schedules in one place
        </p>
        <Link to="/weather" className="dashboard-hero-button">
          Check Weather
        </Link>
      </div>

      <div className="dashboard-intro">
        <h3>Your Farming toolkit</h3>
        <p>
          Access the tools you need to organise your farming activities and plan
          ahead
        </p>
      </div>

      <div className="dashboard-grid">
        {dashboardLinks.map((item) => (
          <article className="dashboard-card" key={item.title}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <Link to={item.path}>{item.action}</Link>
          </article>
        ))}
      </div>

      <div className="dashboard-tips">
        <h3>Plan Ahead, Farm Better</h3>
        <p>
          Before planting, consider expected rainfall, temperature, crop
          requirements and conditions of your farm
        </p>
      </div>
      <p>
        Use AgriCast's weather information and crop resources together to
        support your farming decisions
      </p>
    </section>
  );
}

export default Dashboard;
