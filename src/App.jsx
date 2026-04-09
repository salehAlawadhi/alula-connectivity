import React from 'react';
import './index.css';
import './App.css';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionsSection from './components/SolutionsSection';
import CoverageSection from './components/CoverageSection';
import HowItWorksSection from './components/HowItWorksSection';
import TrustSection from './components/TrustSection';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <ProblemSection />
      <SolutionsSection />
      <CoverageSection />
      <HowItWorksSection />
      <TrustSection />
      
      <section className="section container">
        <div className="final-cta">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>جاهز تبدأ بحل يناسب موقعك؟</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>تواصل معنا مباشرة، ونبدأ بتقييم احتياج الموقع وتحديد الحل المناسب.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/966534997902?text=السلام عليكم، أود الاستفسار عن حلول تقوية الإشارة" className="btn btn-primary whatsapp-anim" target="_blank" rel="noopener noreferrer">
              ابدأ عبر واتساب
            </a>
            <a href="tel:0534997902" className="btn btn-secondary">
              اتصل الآن
            </a>
          </div>
        </div>
      </section>

      <StickyCTA />
    </div>
  );
}

export default App;
