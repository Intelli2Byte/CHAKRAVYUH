import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ShieldCheck, CreditCard, Cloud, Phone, BrainCircuit } from 'lucide-react';

const integrations = [
  {
    icon: MessageSquare,
    title: 'Communication Platforms',
    platforms: 'Gmail • Outlook • Slack • Teams • WhatsApp • SMS',
    desc: 'Phishing detection • Scam filtering • Deepfake voice alerts'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security Systems',
    platforms: 'SIEM • SOC • IAM • Firewalls',
    desc: 'Threat correlation • Centralized monitoring • Incident automation'
  },
  {
    icon: CreditCard,
    title: 'Financial & Transaction Systems',
    platforms: 'Banking platforms • Payment gateways • Digital wallets',
    desc: 'Fraud detection • Transaction verification • Scam prevention'
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    platforms: 'AWS • Azure • Google Cloud',
    desc: 'Cloud threat monitoring • API security • Infrastructure protection'
  },
  {
    icon: Phone,
    title: 'Telecom & Network Providers',
    platforms: 'Airtel • Vodafone • Verizon',
    desc: 'Scam call detection • Phishing SMS filtering • Network threat blocking'
  },
  {
    icon: BrainCircuit,
    title: 'AI Threat Intelligence Network',
    platforms: 'Malware databases • Security feeds • ML models',
    desc: 'Real-time intelligence • Global attack patterns • Predictive forecasting'
  }
];

const IntegrationCard: React.FC<{ item: typeof integrations[0], index: number }> = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5, borderColor: 'rgba(255, 107, 44, 0.5)' }}
    style={{
      padding: '2rem',
      borderRadius: '20px',
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      transition: 'all 0.3s ease'
    }}
  >
    <div style={{ 
      width: '50px', 
      height: '50px', 
      borderRadius: '12px', 
      background: 'rgba(255, 107, 44, 0.1)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      color: '#ff6b2c'
    }}>
      <item.icon size={28} />
    </div>
    <h3 style={{ fontSize: '1.4rem', color: '#fff', fontFamily: 'var(--font-heading)' }}>{item.title}</h3>
    <div style={{ color: '#ff6b2c', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px' }}>
      {item.platforms}
    </div>
    <p style={{ color: '#a0a0a0', fontSize: '0.9rem', lineHeight: 1.6 }}>
      {item.desc}
    </p>
  </motion.div>
);

const IntegrationCapabilities: React.FC = () => {
  return (
    <section id="integrations" style={{ padding: '100px 5%', background: 'linear-gradient(180deg, transparent, rgba(255, 107, 44, 0.02))' }}>
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gradient"
          style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}
        >
          Integration Capabilities
        </motion.h2>
        <p style={{ color: '#a0a0a0', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
          Seamlessly connect Chakravyu with your existing ecosystem for unified defense across all channels.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '2.5rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {integrations.map((item, i) => (
          <IntegrationCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
};

export default IntegrationCapabilities;
