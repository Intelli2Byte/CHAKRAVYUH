import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar, { ScrollProgress } from './components/Navbar';
import HeroChakra from './components/HeroChakra';
import Features from './components/Features';
import ExplainableDefense from './components/ExplainableDefense';
import IntegrationCapabilities from './components/IntegrationCapabilities';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import Dashboard from './pages/Dashboard';
import { Shield, Eye, Lock, Zap } from 'lucide-react';

function LandingPage() {
  return (
    <>
      <HeroChakra />
      <Features />
      <ExplainableDefense />
      <IntegrationCapabilities />
      <Pricing />
      <ContactForm />
      
      {/* Footer */}
      <footer style={{ 
        padding: '4rem 2rem', 
        textAlign: 'center', 
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        color: '#a0a0a0'
      }}>
        <div style={{ 
          color: '#ff6b2c', 
          fontWeight: '900', 
          marginBottom: '1rem', 
          fontFamily: 'var(--font-heading)',
          letterSpacing: '2px'
        }}>
          CHAKRAVYUH
        </div>
        <p style={{ fontSize: '0.8rem' }}>© 2026 Chakravyu AI-Powered Cyber Defense. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>charavyuh.ai@gmail.com</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container" style={{ position: 'relative', background: '#0a0a0a' }}>
        <Navbar />
        <ScrollProgress />

        {/* Background Video Layer */}
        <div className="bg-video-container">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="bg-video"
          >
            <source src="https://static.vecteezy.com/system/resources/previews/003/394/820/mp4/magic-flame-circle-powerful-energy-multi-fire-element-abstract-object-free-video.mp4" type="video/mp4" />
          </video>
          <div className="bg-overlay" />
        </div>

        <main style={{ position: 'relative', zIndex: 10 }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/dashboard/email-scan" 
              element={
                <Dashboard 
                  title="Check Mail" 
                  description="Phishing Emails & Messages Detection. Identifies deceptive communication patterns, suspicious language, and impersonation attempts." 
                  icon={Shield} 
                  type="email" 
                />
              } 
            />
            <Route 
              path="/dashboard/url-analysis" 
              element={
                <Dashboard 
                  title="Analyze Websites" 
                  description="Suspicious URL Detection. Evaluates URLs for malicious patterns, domain anomalies, and phishing indicators." 
                  icon={Eye} 
                  type="url" 
                />
              } 
            />
            <Route 
              path="/dashboard/deepfake-detection" 
              element={
                <Dashboard 
                  title="Deepfake Detection" 
                  description="Identify AI-generated visual and vocal inconsistencies in media." 
                  icon={Lock} 
                  type="deepfake" 
                />
              } 
            />
            <Route 
              path="/dashboard/prompt-injection" 
              element={
                <Dashboard 
                  title="Prompt Injection" 
                  description="Detect and neutralize adversarial prompt injection attempts in LLMs." 
                  icon={Zap} 
                  type="prompt" 
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
