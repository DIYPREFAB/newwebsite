import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import FormServices from "../services/FormServices";
import LEGACY_REDIRECTS from "../routes/redirects";

// Records one website visit per page opened, including page changes that do not reload the site.
const useVisitTracking = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (LEGACY_REDIRECTS[pathname]) return; // old address: the page it redirects to is counted instead
    FormServices.recordVisit(pathname);
  }, [pathname]);
};

export default useVisitTracking;
