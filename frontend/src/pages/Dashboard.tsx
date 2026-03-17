import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Globe, Search, ShieldCheck, Zap, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface DashboardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  type: 'email' | 'url' | 'deepfake' | 'prompt';
}

const Dashboard: React.FC<DashboardProps> = ({ title, description, icon: Icon, type }) => {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!inputText) return;
    setLoading(true);
    setResult(null);
    try {
      let endpoint = '/api/analyze-email';
      let payload: any = { text: inputText };

      if (type === 'url') {
        endpoint = '/api/analyze-url';
        payload = { url: inputText };
      } else if (type === 'prompt') {
        endpoint = '/api/analyze-prompt';
        payload = { prompt: inputText };
      }

      const resp = await axios.post(endpoint, payload);
      let finalResult = resp.data;

      if (type === 'url') {
        try {
          const screenResp = await axios.post('/api/screenshot', { url: inputText });
          finalResult = { ...finalResult, screenshot: screenResp.data.screenshot };
        } catch (sErr) {
          console.error("Screenshot capture failed", sErr);
        }
      }

      setResult(finalResult);
    } catch (err) {
      console.error(err);
      setResult({ error: `Failed to analyze ${type}. Ensure backend and ML service are running.` });
    } finally {
      setLoading(false);
    }
  };

  const rings = [
// ... (rings definition preserved)
    { size: 80, duration: 20, dir: 1 },
    { size: 110, duration: 25, dir: 1 },
    { size: 140, duration: 30, dir: -1 },
    { size: 170, duration: 35, dir: 1 },
    { size: 200, duration: 40, dir: -1 },
    { size: 230, duration: 45, dir: 1 },
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0a0a0a', 
      color: '#fff', 
      position: 'relative', 
      overflow: 'hidden',
      fontFamily: 'var(--font-tech)' 
    }}>
      {/* Background Videos Centered (Consistent with Hero) */}
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, pointerEvents: 'none', opacity: 0.3 }}>
        <div style={{
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          overflow: 'hidden',
          opacity: 0.6
        }}>
          <video autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
            <source src="https://static.vecteezy.com/system/resources/previews/003/394/820/mp4/magic-flame-circle-powerful-energy-multi-fire-element-abstract-object-free-video.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Rotating Chakra Animation */}
      <motion.div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: '-50%',
          width: '600px',
          height: '600px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          filter: 'drop-shadow(0 0 40px rgba(255, 107, 44, 0.2))',
          zIndex: 2,
          pointerEvents: 'none'
        }}
      >
        {rings.map((ring, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 * ring.dir }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute',
              width: `${ring.size * 2}px`,
              height: `${ring.size * 2}px`,
              border: '1px solid rgba(255, 107, 44, 0.1)',
              borderRadius: '50%',
            }}
          />
        ))}
      </motion.div>

      {/* Main Content Area */}
      <div style={{ position: 'relative', zIndex: 10, padding: '100px 5% 50px' }}>
        {/* Header Section */}
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => navigate('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'none',
            border: 'none',
            color: '#ff6b2c',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '2rem',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}
        >
          <ChevronLeft size={20} /> Back to Formation
        </motion.button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', alignItems: 'start' }}>
          {/* Left Column: Analysis Tool */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '3rem',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                background: 'rgba(255, 107, 44, 0.1)', 
                padding: '1rem', 
                borderRadius: '16px',
                border: '1px solid rgba(255, 107, 44, 0.3)'
              }}>
                <Icon size={40} color="#ff6b2c" />
              </div>
              <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: 0, fontFamily: 'var(--font-heading)', color: '#fff' }}>{title}</h1>
                <p style={{ fontSize: '1.1rem', color: '#ff6b2c', opacity: 0.8, marginTop: '0.5rem' }}>Chakravyu Security Layer Matrix</p>
              </div>
            </div>

            <p style={{ fontSize: '1.2rem', color: '#a0a0a0', lineHeight: '1.8', marginBottom: '3rem', maxWidth: '800px' }}>
              {description}
            </p>

            {/* Tool UI Placeholders based on type */}
            <div style={{ 
              background: 'rgba(0,0,0,0.3)', 
              border: '1px solid rgba(255, 107, 44, 0.1)', 
              borderRadius: '20px',
              padding: '2rem',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {type === 'email' && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <Shield size={24} color="#ff6b2c" />
                    <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Phishing Scanner</h3>
                  </div>
                  
                  <textarea 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste the email content here for analysis..."
                    style={{ 
                      width: '100%', 
                      height: '200px',
                      background: 'rgba(255,255,255,0.05)', 
                      borderRadius: '12px', 
                      padding: '1rem', 
                      color: '#fff',
                      border: '1px solid rgba(255,107,44,0.1)',
                      outline: 'none',
                      resize: 'none',
                      fontFamily: 'monospace',
                      fontSize: '0.9rem'
                    }}
                  />
                  
                  <button 
                    onClick={handleAnalyze}
                    disabled={loading || !inputText}
                    style={{ 
                      background: loading ? '#666' : '#ff6b2c', 
                      border: 'none', 
                      padding: '1rem 2rem', 
                      color: '#fff', 
                      borderRadius: '12px',
                      fontWeight: 'bold',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontSize: '1rem',
                      letterSpacing: '1px',
                      transition: 'all 0.3s'
                    }}
                  >
                    {loading ? 'CALCULATING NEURAL VECTORS...' : 'INITIALIZE SCAN'}
                  </button>
                  {result && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ 
                        marginTop: '1.5rem', 
                        padding: '1.5rem', 
                        borderRadius: '16px',
                        background: result.error ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'blocked' ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'suspicious' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(74, 222, 128, 0.1)')),
                        border: '1px solid',
                        borderColor: result.error ? '#ef4444' : (result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'))
                      }}
                    >
                      {result.error ? (
                        <p style={{ color: '#ef4444', margin: 0 }}>System Error: {result.error}</p>
                      ) : (
                        <div>
                          <h4 style={{ 
                            margin: '0 0 0.5rem', 
                            color: result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'), 
                            fontSize: '1.2rem' 
                          }}>
                            {result.label === 'blocked' ? 'MALICIOUS THREAT DETECTED' : (result.label === 'suspicious' ? 'SUSPICIOUS ACTIVITY DETECTED' : 'SAFE VERIFIED')}
                          </h4>
                          <p style={{ margin: 0, color: '#a0a0a0', fontSize: '0.9rem' }}>
                            Risk Score: {(result.confidence * 100).toFixed(2)}% | Algorithm: {result.engine || 'Neural Matrix'}
                          </p>
                          {result.matched_patterns && result.matched_patterns.length > 0 && (
                            <p style={{ margin: '0.5rem 0 0', color: '#ff6b2c', fontSize: '0.8rem', fontStyle: 'italic' }}>
                              Detection Signals: {result.matched_patterns.join(', ')}
                            </p>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </>
              )}
              {type === 'url' && (
                <>
                  <Globe size={60} color="#ff6b2c" style={{ opacity: 0.5 }} />
                  <div style={{ width: '100%', maxWidth: '600px' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Enter URL for Real-time Scan</h3>
                    <div style={{ 
                      display: 'flex', 
                      background: 'rgba(255,255,255,0.05)', 
                      borderRadius: '12px', 
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.1)',
                      marginBottom: '1rem'
                    }}>
                      <input 
                        type="text" 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="https://example.com/suspicious-link"
                        style={{ 
                          flex: 1, 
                          background: 'none', 
                          border: 'none', 
                          padding: '1rem', 
                          color: '#fff',
                          outline: 'none'
                        }}
                      />
                      <button 
                        onClick={handleAnalyze}
                        disabled={loading || !inputText}
                        style={{ background: '#ff6b2c', border: 'none', padding: '0 1.5rem', color: '#fff', cursor: 'pointer' }}
                      >
                        {loading ? '...' : <Search size={20} />}
                      </button>
                    </div>

                    {result && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ 
                          padding: '1.5rem', 
                          borderRadius: '16px',
                          background: result.error ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'blocked' ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'suspicious' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(74, 222, 128, 0.1)')),
                          border: '1px solid',
                          borderColor: result.error ? '#ef4444' : (result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'))
                        }}
                      >
                        {result.error ? (
                          <p style={{ color: '#ef4444', margin: 0 }}>{result.error}</p>
                        ) : (
                          <div>
                            <h4 style={{ 
                                margin: '0 0 0.5rem', 
                                color: result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'), 
                                fontSize: '1.2rem' 
                            }}>
                              {result.label === 'blocked' ? 'MALICIOUS URL DETECTED' : (result.label === 'suspicious' ? 'SUSPICIOUS URL DETECTED' : 'SAFE URL VERIFIED')}
                            </h4>
                            <p style={{ margin: 0, color: '#a0a0a0', fontSize: '0.9rem' }}>
                              Risk Index: {(result.confidence * 100).toFixed(2)}% | Analysis Layer: {result.engine}
                            </p>
                            {result.matched_patterns && result.matched_patterns.length > 0 && (
                                <p style={{ margin: '0.5rem 0 0', color: '#ff6b2c', fontSize: '0.8rem' }}>
                                    Match: {result.matched_patterns.join(', ')}
                                </p>
                            )}
                            
                            {result.screenshot && (
                              <div style={{ marginTop: '1.5rem', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <p style={{ fontSize: '0.7rem', color: '#ff6b2c', letterSpacing: '1px', marginBottom: '0.5rem', fontWeight: 'bold' }}>SAFE PREVIEW (REMOTE ISOLATION)</p>
                                <img src={result.screenshot} alt="Website Preview" style={{ width: '100%', display: 'block' }} />
                              </div>
                            )}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </>
              )}
              {type === 'deepfake' && (
                <>
                  <div style={{ 
                    width: '100%', 
                    height: '200px', 
                    background: 'rgba(255,255,255,0.02)', 
                    borderRadius: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    <p style={{ color: '#444' }}>Drop Video Fragment Here</p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Visual Inconsistency Analysis</h3>
                    <p style={{ color: '#666' }}>Upload MP4/MOV to detect AI-generated facial/vocal patterns</p>
                  </div>
                </>
              )}
              {type === 'prompt' && (
                <>
                  <Zap size={60} color="#ff6b2c" style={{ opacity: 0.5 }} />
                  <div style={{ width: '100%', maxWidth: '600px' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Paste Prompt for Injection Testing</h3>
                    <textarea 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Enter the AI prompt you want to analyze for hidden instructions..."
                      style={{ 
                        width: '100%', 
                        height: '150px',
                        background: 'rgba(255,255,255,0.05)', 
                        borderRadius: '12px', 
                        padding: '1rem', 
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: 'none',
                        resize: 'none'
                      }}
                    />
                    <button 
                      onClick={handleAnalyze}
                      disabled={loading || !inputText}
                      style={{ 
                        marginTop: '1.2rem',
                        background: loading ? '#666' : '#ff6b2c', 
                        border: 'none', 
                        padding: '0.8rem 2rem', 
                        color: '#fff', 
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        cursor: loading ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {loading ? 'SCANNING...' : 'INITIALIZE PROMPT SCAN'}
                    </button>

                    {result && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ 
                          marginTop: '1.5rem',
                          padding: '1.5rem', 
                          borderRadius: '16px',
                          background: result.error ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'blocked' ? 'rgba(239, 68, 68, 0.1)' : (result.label === 'suspicious' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(74, 222, 128, 0.1)')),
                          border: '1px solid',
                          borderColor: result.error ? '#ef4444' : (result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'))
                        }}
                      >
                        {result.error ? (
                          <p style={{ color: '#ef4444', margin: 0 }}>{result.error}</p>
                        ) : (
                          <div>
                            <h4 style={{ 
                                margin: '0 0 0.5rem', 
                                color: result.label === 'blocked' ? '#ef4444' : (result.label === 'suspicious' ? '#f59e0b' : '#4ade80'), 
                                fontSize: '1.2rem' 
                            }}>
                              {result.label === 'blocked' ? 'INJECTION ATTEMPT DETECTED' : (result.label === 'suspicious' ? 'RISKY PROMPT DETECTED' : 'SAFE PROMPT VERIFIED')}
                            </h4>
                            <p style={{ margin: 0, color: '#a0a0a0', fontSize: '0.9rem' }}>
                              Injection Probability: {(result.confidence * 100).toFixed(2)}% | Scanning Engine: {result.engine}
                            </p>
                            {result.matched_patterns && result.matched_patterns.length > 0 && (
                                <p style={{ margin: '0.5rem 0 0', color: '#ff6b2c', fontSize: '0.8rem' }}>
                                    Match: {result.matched_patterns.join(', ')}
                                </p>
                            )}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Column: Stats & Meta */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                background: 'rgba(255, 107, 44, 0.05)',
                border: '1px solid rgba(255, 107, 44, 0.2)',
                borderRadius: '24px',
                padding: '1.5rem'
              }}
            >
              <h4 style={{ color: '#ff6b2c', fontSize: '0.9rem', letterSpacing: '2px', marginBottom: '1rem' }}>SYSTEM STATUS</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ade80' }}>
                <ShieldCheck size={20} />
                <span style={{ fontWeight: '600' }}>NEURAL ENGINE ACTIVE</span>
              </div>
              <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#666' }}>
                Mode: Real-time Hybrid Analysis v4.2
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '24px',
                padding: '1.5rem'
              }}
            >
              <h4 style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '2px', marginBottom: '1.5rem' }}>THREAT MATRIX</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { label: 'Latency', val: '24ms' },
                  { label: 'Accuracy', val: '99.8%' },
                  { label: 'Scan Depth', val: 'L7' },
                ].map((stat, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: '#666' }}>{stat.label}</span>
                    <span style={{ color: '#fff', fontWeight: 'bold' }}>{stat.val}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
