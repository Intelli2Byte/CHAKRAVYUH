import React from 'react';
import { motion } from 'framer-motion';
import { Shield, PlayCircle, Globe, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
  { 
    icon: Shield, 
    title: 'Check Mail', 
    desc: 'Phishing Emails & Messages Detection. Identifies deceptive communication patterns, suspicious language, and impersonation attempts.',
    route: '/dashboard/email-scan'
  },
  { 
    icon: Globe, 
    title: 'Analyze Websites', 
    desc: 'Suspicious URL Detection. Evaluates URLs for malicious patterns, domain anomalies, and phishing indicators.',
    route: '/dashboard/url-analysis'
  },
  { 
    icon: PlayCircle, 
    title: 'Deepfake Calls / Videos', 
    desc: 'Deepfake Video Detection. Detects manipulated or AI-generated video content using visual inconsistency analysis and AI-based classification.',
    route: '/dashboard/deepfake-detection'
  },
  { 
    icon: Zap, 
    title: 'Prompt injection', 
    desc: 'Prompt Injection Detection. Analyzes input prompts to identify malicious or manipulated instructions targeting AI systems.',
    route: '/dashboard/prompt-injection'
  },
];

const FeatureCard: React.FC<{ feature: typeof features[0], index: number }> = ({ feature, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(feature.route);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -10, boxShadow: "0 20px 50px rgba(255, 107, 44, 0.25)", borderColor: "rgba(255, 107, 44, 0.4)" }}
      onClick={handleClick}
      style={{
        padding: '2.5rem',
        borderRadius: '24px',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s ease'
      }}
    >
      <div style={{ color: '#ff6b2c', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 10px rgba(255, 107, 44, 0.5))' }}>
        <feature.icon size={44} strokeWidth={1.5} />
      </div>
      <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: '#fff', fontFamily: 'var(--font-heading)', letterSpacing: '1px' }}>{feature.title}</h3>
      <p style={{ color: '#a0a0a0', lineHeight: 1.6, fontSize: '0.95rem' }}>{feature.desc}</p>
    </motion.div>
  );
};

const Features: React.FC = () => {
  return (
    <section id="features" style={{ padding: '100px 5%' }}>
      <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}
          className="text-gradient"
        >
          Core Defense Layers
        </motion.h2>
        <p style={{ color: '#a0a0a0', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
          Explore the multi-dimensional security approach that powers the Chakravyu platform.
        </p>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {features.map((f, i) => (
          <FeatureCard key={i} feature={f} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Features;
