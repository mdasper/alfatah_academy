import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { siteContent } from "./data/content";
import { LenisProvider } from "./hooks/useLenis";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import MobileActionBar from "./components/MobileActionBar";
import Navbar from "./components/Navbar";
import PageTransition from "./components/PageTransition";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import WhatsAppButton from "./components/WhatsAppButton";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Courses = lazy(() => import("./pages/Courses"));
const CourseLanding = lazy(() => import("./pages/CourseLanding"));
const Faculty = lazy(() => import("./pages/Faculty"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": `${siteContent.brand.name} — Online Tuition Grade 4 to 12`,
      "/about": `About | ${siteContent.brand.name}`,
      "/courses": `Courses & Programmes | ${siteContent.brand.name}`,
      "/faculty": `Faculty & Departments | ${siteContent.brand.name}`,
      "/contact": `Contact & Enquiry | ${siteContent.brand.name}`,
    };
    document.title = titles[location.pathname] || `${siteContent.brand.name}`;
  }, [location.pathname]);

  return (
    <PageTransition>
      <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseLanding />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--heading)] focus:px-4 focus:py-2 focus:text-xs focus:text-white"
        >
          Skip to content
        </a>

        {/* Faint paper-grain overlay */}
        <div className="paper-grain" aria-hidden="true" />

        <CustomCursor />
        <ScrollProgress />
        <Preloader />
        <Navbar />

        <AnimatedRoutes />

        <Footer />
        <WhatsAppButton />
        <MobileActionBar />
      </LenisProvider>
    </BrowserRouter>
  );
}
