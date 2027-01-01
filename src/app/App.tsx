import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { useTheme } from "../hooks/useTheme";
import { useScrollToTop } from "../hooks/useScrollToTop";
import { ROUTES } from "../routes/paths";

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Experience = lazy(() => import('../pages/Experience'));
const Skills = lazy(() => import('../pages/Skills'));
const CaseStudies = lazy(() => import('../pages/CaseStudies'));
const CaseStudyDetail = lazy(() => import('../pages/CaseStudyDetail'));
const Architecture = lazy(() => import('../pages/Architecture'));
const Leadership = lazy(() => import('../pages/Leadership'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

function ScrollToTopWrapper({ children }: { children: React.ReactNode }) {
  useScrollToTop();
  return <>{children}</>;
}

function RouteFallback() {
  return (
    <div className="container-page py-24 text-center text-zinc-500 dark:text-zinc-400">
      Loading…
    </div>
  );
}

export default function App() {
  useTheme(); // global theme sync
  return (
    <Router>
      <ScrollToTopWrapper>
        <MainLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path={ROUTES.home} element={<Home />} />
              <Route path={ROUTES.about} element={<About />} />
              <Route path={ROUTES.experience} element={<Experience />} />
              <Route path={ROUTES.skills} element={<Skills />} />
              <Route path={ROUTES.caseStudies} element={<CaseStudies />} />
              <Route path={ROUTES.caseStudyDetail} element={<CaseStudyDetail />} />
              <Route path={ROUTES.architecture} element={<Architecture />} />
              <Route path={ROUTES.leadership} element={<Leadership />} />
              <Route path={ROUTES.contact} element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </ScrollToTopWrapper>
    </Router>
  );
}
