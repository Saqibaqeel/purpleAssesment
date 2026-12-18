import { useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardNavigationContext } from "./DashboardNavigationContext";

const DashboardNavigationProvider = ({ children }) => {
  const navigate = useNavigate();
  const guardRef = useRef(null);

  const requestNavigation = useCallback(
    (path) => {
      if (guardRef.current) {
        guardRef.current(path);
        return;
      }

      navigate(path);
    },
    [navigate],
  );

  const registerNavigationGuard = useCallback((guard) => {
    guardRef.current = guard;
    return () => {
      if (guardRef.current === guard) guardRef.current = null;
    };
  }, []);

  const value = useMemo(
    () => ({ requestNavigation, registerNavigationGuard }),
    [requestNavigation, registerNavigationGuard],
  );

  return (
    <DashboardNavigationContext.Provider value={value}>
      {children}
    </DashboardNavigationContext.Provider>
  );
};

export default DashboardNavigationProvider;
