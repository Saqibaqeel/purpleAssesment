
import Availability from "../features/dashboard/components/Availability";
import SideNav from "../features/dashboard/components/SideNav";
import "../features/dashboard/components/Dashboard.css";
import DashboardNavigationProvider from "../features/dashboard/components/DashboardNavigationProvider";

const AvailabilityPage = () => (
  <DashboardNavigationProvider>
    <div className="dashboard-layout">
      <SideNav />
      <Availability />
    </div>
  </DashboardNavigationProvider>
);

export default AvailabilityPage;