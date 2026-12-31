import React, { Suspense, lazy } from 'react';

import { LanguageProvider } from './context/LanguageContext';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import LazySection from './components/LazySection';

const Experience   = lazy(() => import('./components/Experience'));
const Certificates = lazy(() => import('./components/Certificates'));
const Projects     = lazy(() => import('./components/Projects'));
const Contact      = lazy(() => import('./components/Contact'));
const Footer       = lazy(() => import('./components/Footer'));

export default function App() {
  return (
    <LanguageProvider>
      <div className="bg-black text-white min-h-screen w-full overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />

          {/* Experience — ~900px tall on mobile */}
          <LazySection id="experience">
            <Suspense fallback={<SectionSkeleton minHeight="900px" />}>
              <Experience />
            </Suspense>
          </LazySection>

          <Skills />

          {/* Certificates — ~600px tall on mobile */}
          <LazySection id="certificates">
            <Suspense fallback={<SectionSkeleton minHeight="600px" />}>
              <Certificates />
            </Suspense>
          </LazySection>

          {/* Projects — ~1200px tall on mobile */}
          <LazySection id="projects">
            <Suspense fallback={<SectionSkeleton minHeight="1200px" />}>
              <Projects />
            </Suspense>
          </LazySection>

          {/* Contact — ~500px tall on mobile */}
          <LazySection id="contact">
            <Suspense fallback={<SectionSkeleton minHeight="500px" />}>
              <Contact />
            </Suspense>
          </LazySection>
        </main>

        {/* Footer — ~150px tall */}
        <Suspense fallback={<SectionSkeleton minHeight="150px" />}>
          <LazySection>
            <Footer />
          </LazySection>
        </Suspense>

        <BackToTop />
      </div>
    </LanguageProvider>
  );
}

/* ─── Skeleton placeholder ─── */
function SectionSkeleton({ minHeight = '400px' }) {
  return (
    <div
      style={{ minHeight }}
      className="w-full py-12 px-4"
      aria-hidden="true"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="h-8 w-40 rounded-lg bg-white/5 animate-pulse" />
        <div className="h-px w-full bg-white/5" />
        <div className="space-y-4">
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}