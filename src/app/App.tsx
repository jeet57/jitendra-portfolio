import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Experience from '../pages/Experience';
import CaseStudies from '../pages/CaseStudies';
import CaseStudyDetail from '../pages/CaseStudyDetail';
import Architecture from '../pages/Architecture';
import Contact from '../pages/Contact';
import { useTheme } from "../hooks/useTheme";
import { useScrollToTop } from "../hooks/useScrollToTop";

function ScrollToTopWrapper({ children }: { children: React.ReactNode }) {
  useScrollToTop();
  return <>{children}</>;
}


export default function App() {
  useTheme(); // 👈 global theme sync
  return (
    <Router>
       <ScrollToTopWrapper>
           <MainLayout>
             <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/experience" element={<Experience />} />
               <Route path="/case-studies" element={<CaseStudies />} />
               <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
               <Route path="/architecture" element={<Architecture />} />
               <Route path="/contact" element={<Contact />} />
             </Routes>
           </MainLayout>
           </ScrollToTopWrapper>
         </Router>
  );
}
