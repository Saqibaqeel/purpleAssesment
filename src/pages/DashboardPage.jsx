import Dashboard from "../features/dashboard/components/Dashboard";
import DashboardNavigationProvider from "../features/dashboard/components/DashboardNavigationProvider";

const DashboardPage = () => (
  <DashboardNavigationProvider>
    <Dashboard />
  </DashboardNavigationProvider>
);

export default DashboardPage;