import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const plans = [
  { 
    name: 'Sentinel', 
    price: '$29', 
    features: ['Basic AI Analysis', 'Standard Encryption', 'Single Domain', '24/7 Support'],
    recommended: false 
  },
  { 
    name: 'Guardian', 
    price: '$99', 
    features: ['Advanced Neural Defense', 'Quantum Shield Layer', 'Unlimited Domains', 'Priority Response'],
    recommended: true 
  },
  { 
    name: 'Overlord', 
    price: '$249', 
    features: ['Infinite Throughput', 'Custom AI Modeling', 'Full Infrastructure Coverage', 'White-glove Service'],
    recommended: false 
  },
];

const Pricing: React.FC = () => {
  const navigate = useNavigate();

  const handleDeploy = () => {
    navigate('/dashboard/email-scan'); // Default dashboard
  };

  return (
    <section id="pricing">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gradient"
          style={{ fontSize: '3rem', marginBottom: '1rem' }}
        >
          Select Your Defense Tier
        </motion.h2>
        <p style={{ color: '#a0a0a0', maxWidth: '600px', margin: '0 auto' }}>
          Flexible security layers designed to scale with your digital footprint.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2.5rem',
        alignItems: 'center',
      }}>
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: plan.recommended ? 1.05 : 1.03 }}
            style={{
              padding: '3rem',
              borderRadius: '16px',
              background: plan.recommended ? 'rgba(255, 107, 44, 0.05)' : 'rgba(255, 255, 255, 0.02)',
              border: `1px solid ${plan.recommended ? '#ff6b2c' : 'rgba(255, 255, 255, 0.1)'}`,
              position: 'relative',
              textAlign: 'center',
              boxShadow: plan.recommended ? '0 10px 40px rgba(255, 107, 44, 0.2)' : 'none',
              overflow: 'hidden',
            }}
          >
            {plan.recommended && (
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                background: '#ff6b2c',
                color: 'white',
                padding: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
              }}>
                Recommended
              </div>
            )}
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#fff' }}>{plan.name}</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '2rem', color: '#ff6b2c' }}>
              {plan.price}<span style={{ fontSize: '1rem', color: '#a0a0a0' }}>/mo</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem', textAlign: 'left' }}>
              {plan.features.map((feature, j) => (
                <li key={j} style={{ color: '#a0a0a0', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <Check size={18} color="#ff6b2c" />
                  {feature}
                </li>
              ))}
            </ul>
            <button 
              onClick={() => handleDeploy()}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: '8px',
                background: plan.recommended ? '#ff6b2c' : 'transparent',
                border: '1px solid #ff6b2c',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Deploy Layer
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
