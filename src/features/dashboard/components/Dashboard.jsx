import { useLocation } from "react-router-dom";
import Bookings from "./Bookings";
import SideNav from "./SideNav";
import "./Dashboard.css";

const sections = {
  "/dashboard/home": {
    title: "Home",
    description: "Your creator dashboard at a glance.",
    message: "Your latest activity and creator updates will appear here.",
  },
  "/dashboard/messages": {
    title: "Messages",
    description: "Keep up with conversations from fans and brands.",
    message: "Your conversations will appear here.",
  },
  "/dashboard/analytics": {
    title: "Analytics",
    description: "See how your creator profile and content are performing.",
    message: "Your performance insights will appear here.",
  },
  "/dashboard/brands": {
    title: "Brands & Work",
    description: "Manage brand partnerships and collaboration requests.",
    message: "Your brand opportunities will appear here.",
  },
  "/dashboard/dm-automation": {
    title: "DM Automation",
    description: "Manage automated replies to your direct messages.",
    message: "Your automation settings will appear here.",
  },
  "/dashboard/scheduling": {
    title: "Scheduling Posts",
    description: "Plan and manage your upcoming posts.",
    message: "Your scheduled posts will appear here.",
  },
  "/dashboard/wallet": {
    title: "Wallet & Earnings",
    description: "Review your balance, earnings, and payouts.",
    message: "Your earnings details will appear here.",
  },
  "/dashboard/learn": {
    title: "Learn & Earn",
    description: "Explore resources and opportunities for creators.",
    message: "Your learning resources will appear here.",
  },
};

const Dashboard = () => {
  const { pathname } = useLocation();
  const section = sections[pathname];

  return (
    <div className="dashboard-layout">
      <SideNav />
      <main className="dashboard-layout__content">
        {pathname === "/dashboard" ? (
          <Bookings />
        ) : (
          <section className="dashboard-section">
            <header className="dashboard-section__header">
              <h1>{section?.title ?? "Dashboard"}</h1>
              <p>{section?.description ?? "Your creator dashboard."}</p>
            </header>
            <div className="dashboard-section__empty">
              <i className="fa-regular fa-folder-open" aria-hidden="true" />
              <p>{section?.message ?? "Choose a section from the sidebar."}</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;