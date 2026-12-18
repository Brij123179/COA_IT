import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SyllabusPage from './pages/SyllabusPage';
import LessonPlanningPage from './pages/LessonPlanningPage';
import TheoryAssessmentPage from './pages/TheoryAssessmentPage';
import MaterialsPage from './pages/MaterialsPage';
import { courseTemplateData } from './data/courseTemplateData';

// Map pathnames to internal page keys
const ROUTE_MAP = {
  '/': 'home',
  '/home': 'home',
  '/syllabus': 'syllabus',
  '/lessons': 'lessons',
  '/lesson-planning': 'lessons',
  '/course-planning': 'lessons',
  '/theory': 'theory',
  '/theory-assessment': 'theory',
  '/material': 'materials',
  '/materials': 'materials'
};

// Map internal page keys to canonical URL paths
const PAGE_TO_URL = {
  home: '/home',
  syllabus: '/syllabus',
  lessons: '/lesson-planning',
  theory: '/theory-assessment',
  materials: '/materials'
};

function getPageFromCurrentPath() {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return ROUTE_MAP[pathname] || 'home';
}

export default function App() {
  // Page Routing State initialized from URL
  const [activePage, setActivePageState] = useState(() => getPageFromCurrentPath());

  // Global Toast Notifications State
  const [toasts, setToasts] = useState([]);

  // Default theme is locked to light
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    try {
      localStorage.setItem('coa_portal_theme', 'light');
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Navigate handler that synchronizes URL in browser address bar
  const setActivePage = useCallback((pageId, shouldPushHistory = true) => {
    setActivePageState(pageId);

    if (shouldPushHistory && typeof window !== 'undefined') {
      const canonicalUrl = PAGE_TO_URL[pageId] || `/${pageId}`;
      const currentClean = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';

      if (currentClean !== canonicalUrl) {
        window.history.pushState({ page: pageId }, '', canonicalUrl);
      }
    }
  }, []);

  // Listen for browser Back/Forward (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const targetPage = getPageFromCurrentPath();
      setActivePage(targetPage, false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [setActivePage]);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  return (
    <div className="app-wrapper">
      {/* Global Navigation Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        meta={courseTemplateData.meta}
      />

      {/* Main Page View Container */}
      <main className="main-content">
        {activePage === 'home' && (
          <HomePage
            data={courseTemplateData}
            setActivePage={setActivePage}
            onToast={addToast}
          />
        )}
        {activePage === 'syllabus' && (
          <SyllabusPage
            data={courseTemplateData}
            onToast={addToast}
          />
        )}
        {activePage === 'lessons' && (
          <LessonPlanningPage
            data={courseTemplateData}
            onToast={addToast}
          />
        )}
        {activePage === 'theory' && (
          <TheoryAssessmentPage
            data={courseTemplateData}
            onToast={addToast}
          />
        )}
        {activePage === 'materials' && (
          <MaterialsPage
            data={courseTemplateData}
            onToast={addToast}
          />
        )}
      </main>

      {/* Global University Footer */}
      <Footer
        meta={courseTemplateData.meta}
        setActivePage={setActivePage}
      />

      {/* Floating Toast Notification Container */}
      {toasts.length > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            pointerEvents: 'none'
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                background: toast.type === 'success' ? '#065f46' : '#1e293b',
                color: '#ffffff',
                padding: '0.85rem 1.35rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
                fontSize: '0.9rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                animation: '0.25s ease-out fadeIn',
                pointerEvents: 'auto',
                border: '1px solid rgba(255, 255, 255, 0.15)'
              }}
            >
              {toast.type === 'success' ? '✓ ' : 'ℹ '}
              {toast.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
