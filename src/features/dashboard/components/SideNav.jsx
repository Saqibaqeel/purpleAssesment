import { useLocation, useNavigate } from "react-router-dom";
import { useDashboardNavigation } from "./DashboardNavigationContext";
import "./SideNav.css";

const menuGroups = [
  {
    label: "Overview",
    items: [
      { label: "Home", icon: "fa-solid fa-house", path: "/dashboard/home" },
      { label: "Bookings", icon: "fa-regular fa-calendar", path: "/dashboard" },
      { label: "Messages", icon: "fa-regular fa-comment-dots", path: "/dashboard/messages" },
      { label: "Analytics", icon: "fa-solid fa-chart-column", path: "/dashboard/analytics" },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", icon: "fa-regular fa-handshake", badge: "3", path: "/dashboard/brands" },
      { label: "DM Automation", icon: "fa-solid fa-bolt", path: "/dashboard/dm-automation" },
      { label: "Scheduling Posts", icon: "fa-regular fa-calendar-check", path: "/dashboard/scheduling" },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", icon: "fa-regular fa-credit-card", path: "/dashboard/wallet" },
      { label: "Learn & Earn", icon: "fa-solid fa-book-open", path: "/dashboard/learn" },
    ],
  },
];

const SideNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const dashboardNavigation = useDashboardNavigation();
  const activeItem =
    menuGroups.flatMap((group) => group.items).find((item) => {
      if (item.label === "Bookings") {
        return pathname === "/dashboard" || pathname.startsWith("/dashboard/availability");
      }
      return item.path === pathname;
    })?.label ?? "";
  const navigateTo = (path) => {
    if (dashboardNavigation) {
      dashboardNavigation.requestNavigation(path);
      return;
    }

    navigate(path);
  };

  return (
    <aside className="dashboard-sidebar" aria-label="Dashboard sidebar">
      <div className="dashboard-sidebar__top">
        <button
          className="dashboard-sidebar__brand"
          type="button"
          onClick={() => navigateTo("/dashboard")}
        >
          <span className="dashboard-sidebar__logo" aria-hidden="true" />
          <span>Creators.app</span>
        </button>

        <div className="dashboard-sidebar__website">
          <span className="dashboard-sidebar__eyebrow">Your website</span>
          <button
            className="dashboard-sidebar__website-button"
            type="button"
            onClick={() => navigateTo("/website")}
          >
            <span className="dashboard-sidebar__avatar dashboard-sidebar__avatar--website">
              AK
            </span>
            <span className="dashboard-sidebar__website-url">
              creators.app/aanya
            </span>
            <i className="fa-solid fa-chevron-right dashboard-sidebar__chevron" aria-hidden="true" />
          </button>
        </div>

        <nav className="dashboard-sidebar__nav" aria-label="Dashboard navigation">
          {menuGroups.map((group) => (
            <div className="dashboard-sidebar__group" key={group.label}>
              <span className="dashboard-sidebar__eyebrow">{group.label}</span>
              <div className="dashboard-sidebar__items">
                {group.items.map((item) => (
                  <button
                    className={`dashboard-sidebar__item${
                      activeItem === item.label
                        ? " dashboard-sidebar__item--active"
                        : ""
                    }`}
                    type="button"
                    key={item.label}
                    aria-current={activeItem === item.label ? "page" : undefined}
                    onClick={() => navigateTo(item.path)}
                  >
                    <i
                      className={`dashboard-sidebar__item-icon ${item.icon}`}
                      aria-hidden="true"
                    />
                    <span className="dashboard-sidebar__item-label">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="dashboard-sidebar__badge">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <button className="dashboard-sidebar__profile" type="button">
        <span className="dashboard-sidebar__avatar">KD</span>
        <span className="dashboard-sidebar__profile-copy">
          <span className="dashboard-sidebar__profile-name">Karina Dang</span>
          <span className="dashboard-sidebar__profile-email">
            karinadang.design@gmail.com
          </span>
        </span>
        <span className="dashboard-sidebar__profile-chevron" aria-hidden="true">
          <i className="fa-solid fa-chevron-up" />
          <i className="fa-solid fa-chevron-down" />
        </span>
      </button>
    </aside>
  );
};

export default SideNav;
