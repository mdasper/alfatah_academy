import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { siteContent } from "./data/content";
import { LenisProvider } from "./hooks/useLenis";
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
const LandingPage = lazy(() => import("./pages/LandingPage"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Reviews = lazy(() => import("./pages/Reviews"));
const NotFound = lazy(() => import("./pages/NotFound"));

function AppShell() {
  const location = useLocation();
  const isLanding = location.pathname.startsWith("/lp");

  useEffect(() => {
    if (isLanding) return;
    const titles = {
      "/": `${siteContent.brand.name} — Online Tuition Grade 4 to 12`,
      "/about": `About | ${siteContent.brand.name}`,
      "/courses": `Courses & Programmes | ${siteContent.brand.name}`,
      "/faculty": `Faculty & Departments | ${siteContent.brand.name}`,
      "/contact": `Contact & Enquiry | ${siteContent.brand.name}`,
      "/privacy": `Privacy Policy | ${siteContent.brand.name}`,
      "/reviews": `Reviews | ${siteContent.brand.name}`,
    };
    document.title = titles[location.pathname] || `${siteContent.brand.name}`;
  }, [location.pathname, isLanding]);

  const routes = (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseLanding />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/contact" element={<Contact />} />

        {/* Ad Landing Pages (/lp/*) */}
        <Route path="/lp/admissions" element={<LandingPage routeKey="admissions" />} />
        <Route path="/lp/board/:board" element={<LandingPage routeKey="board" />} />
        <Route path="/lp/neet-jee" element={<LandingPage routeKey="neet-jee" />} />
        <Route path="/lp/abacus" element={<LandingPage routeKey="abacus" />} />
        <Route path="/lp/language/:lang" element={<LandingPage routeKey="language" />} />
        <Route path="/lp/english" element={<LandingPage routeKey="english" />} />
        <Route path="/lp/faculty" element={<LandingPage routeKey="faculty" />} />
        <Route path="/lp/*" element={<Navigate to="/lp/admissions" replace />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/reviews" element={<Reviews />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );

  if (isLanding) {
    return (
      <>
        <ScrollProgress />
        {routes}
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--heading)] focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to content
      </a>
      <div className="paper-grain" aria-hidden="true" />
      <ScrollProgress />
      <Preloader />
      <Navbar />
      <PageTransition>{routes}</PageTransition>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <AppShell />
      </LenisProvider>
    </BrowserRouter>
  );
}
