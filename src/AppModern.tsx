import { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Preloader from "@/components/Pre.tsx";
import Navbar from "@/components/Navbar.tsx";
import Footer from "@/components/Footer.tsx";
import ScrollToTop from "@/components/ScrollToTop.tsx";
import ErrorBoundary from "@/components/ErrorBoundary.tsx";
import DevCursor from "@/components/ui/DevCursor.tsx";
import { useUIStore } from "@/stores";
import "@/styles/tailwind.css";

// Lazy load route components for better performance
const Home = lazy(() => import("@/components/Home/Home.tsx"));
const About = lazy(() => import("@/components/About/About.tsx"));
const AppsIndex = lazy(() => import("@/components/Apps/AppsIndex.tsx"));
const AppDetail = lazy(() => import("@/components/Apps/AppDetail.tsx"));
const Resume = lazy(() => import("@/components/Resume/Resume.tsx"));
const Blog = lazy(() => import("@/components/Blog/Blog.tsx"));
const BlogPost = lazy(() => import("@/components/Blog/BlogPost.tsx"));
const TouchBlockPrivacy = lazy(
  () => import("@/components/Legal/TouchBlockPrivacy.tsx")
);

// Loading component for Suspense
const RouteLoader: React.FC = () => (
  <div className="route-loader">
    <div className="pulse" role="status">
      <span className="sr-only">Loading…</span>
    </div>
  </div>
);

function App() {
  const [load, setLoad] = useState(true);
  const { setLoading, theme } = useUIStore();

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoad(false);
      setLoading(false);
    }, 900);

    return () => {
      clearTimeout(timer);
      setLoading(false);
    };
  }, [setLoading]);

  return (
    <ErrorBoundary>
      <Router>
        <Analytics />
        <DevCursor />
        <Preloader load={load} />
        <div className="App flex min-h-screen flex-col" id={load ? "no-scroll" : "scroll"}>
          <Navbar />
          <ScrollToTop />
          <main className="flex-1">
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/apps" element={<AppsIndex />} />
                <Route path="/apps/:slug" element={<AppDetail />} />
                <Route path="/project" element={<Navigate to="/apps" replace />} />
                <Route path="/about" element={<About />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/blogs" element={<Blog />} />
                <Route path="/blogs/:slug" element={<BlogPost />} />
                <Route path="/touch-block/privacy" element={<TouchBlockPrivacy />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
