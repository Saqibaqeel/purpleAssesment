import { createContext, useContext } from "react";

export const DashboardNavigationContext = createContext(null);

export const useDashboardNavigation = () =>
  useContext(DashboardNavigationContext);
