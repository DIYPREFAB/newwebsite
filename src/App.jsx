import "./App.css";
import "./Responsive.css";
import "./assets/geo-styles.css";
import { Route, Routes } from "react-router-dom";
import RoutesPath from './helper/Routes/Routes'
import PageNotFound from "./pages/PageNotFound";
import { Suspense } from "react";
import useScrollToTop from "./hooks/useScrollToTop";
import useVisitTracking from "./hooks/useVisitTracking";
import WhatsAppButton from "./common/WhatsAppButton";
import ChatBot from "./components/chatbot/ChatBot";
import RouteMetaTags from "./seo/RouteMetaTags";
import ProjectsPresenting from "./components/projects3d/ProjectsPresenting";

const App = () => {
  // Hook to scroll to top on route change
  useScrollToTop();
  // Record each page opened with the website-visits API
  useVisitTracking();

  return (
    <>
      {/* Title / description / canonical / Open Graph for the current route */}
      <RouteMetaTags />
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#001524" }} aria-hidden="true" />}>
        <Routes>
          {
            RoutesPath()
          }

          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
      
      {/* Global WhatsApp Button - Available on all pages */}
      <WhatsAppButton />

      {/* DIY-VA chatbot: launcher (bottom-right) and chat panel, on all pages */}
      <ChatBot />

      {/* "Presenting DIYPREFAB project" screen: opened from the home popup, survives the route change */}
      <ProjectsPresenting />
    </>
  );
}

export default App;
