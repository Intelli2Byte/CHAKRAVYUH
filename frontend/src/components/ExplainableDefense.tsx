import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radar, Brain, Lightbulb, ShieldCheck } from 'lucide-react';

const cards = [
  {
    id: 1,
    title: 'SCAN',
    icon: Radar,
    desc: 'Incoming digital signals are captured and prepared for inspection.',
    color: '#FF6B2C', // Chakra Orange
    iconAnim: { rotate: 360 }
  },
  {
    id: 2,
    title: 'DETECT',
    icon: Brain,
    desc: 'AI threat intelligence identifies suspicious patterns and anomalies.',
    color: '#E53935', // Crimson Red
    iconAnim: { scale: [1, 1.2, 1] }
  },
  {
    id: 3,
    title: 'EXPLAIN',
    icon: Lightbulb,
    desc: 'Transparent AI reasoning reveals why activity is considered a threat.',
    color: '#FF8A50', // Glow Accent
    iconAnim: { opacity: [0.5, 1, 0.5] }
  },
  {
    id: 4,
    title: 'PROTECT',
    icon: ShieldCheck,
    desc: 'Chakravyu activates multi-layer defense to neutralize the attack.',
    color: '#C62828', // Deep Red
    iconAnim: { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
  }
];

const FloatingCard: React.FC<{ card: typeof cards[0]; index: number }> = ({ card, index }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top) / rect.height - 0.5;
    const y = (e.clientX - rect.left) / rect.width - 0.5;
    setRotate({ x: x * 20, y: -y * 20 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ 
          y: [-10, 10, -10],
          rotateX: rotate.x,
          rotateY: rotate.y
        }}
        transition={{ 
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 },
          rotateX: { type: 'spring', stiffness: 300, damping: 20 },
          rotateY: { type: 'spring', stiffness: 300, damping: 20 }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.05 }}
        style={{
          width: '280px',
          height: '380px',
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(15px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden'
        }}
      >
        {/* Chakra Glow Beneath */}
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          width: '120%',
          height: '40%',
          background: `radial-gradient(circle, ${card.color}44 0%, transparent 70%)`,
          filter: 'blur(20px)',
          zIndex: -1
        }} />

        {/* Hover Border Gradient */}
        <motion.div
          className="hover-border"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '24px',
            border: `2px solid ${card.color}`,
            pointerEvents: 'none'
          }}
        />

        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          background: `${card.color}15`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
          boxShadow: `0 0 20px ${card.color}33`,
          border: `1px solid ${card.color}44`
        }}>
          <motion.div
            animate={card.iconAnim}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <card.icon size={40} color={card.color} strokeWidth={1.5} />
          </motion.div>
        </div>

        <h3 style={{ 
          fontSize: '1.8rem', 
          marginBottom: '1rem', 
          color: '#fff', 
          fontWeight: '800', 
          fontFamily: 'var(--font-heading)',
          letterSpacing: '2px'
        }}>
          {card.title}
        </h3>
        
        <p style={{ 
          color: '#a0a0a0', 
          textAlign: 'center', 
          fontSize: '0.95rem', 
          lineHeight: 1.6,
          fontFamily: 'var(--font-main)'
        }}>
          {card.desc}
        </p>
      </motion.div>
    </motion.div>
  );
};

const ConnectionLine: React.FC<{ colorStart: string; colorEnd: string }> = ({ colorStart, colorEnd }) => (
  <div style={{ 
    width: '100px', 
    height: '2px', 
    background: `linear-gradient(90deg, ${colorStart}, ${colorEnd})`,
    position: 'relative',
    opacity: 0.3,
    marginTop: '190px', // Center relative to cards
    display: 'none' // Hidden on mobile, handled by flex gap
  }}>
    <motion.div
      animate={{ x: [0, 100], opacity: [0, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      style={{
        position: 'absolute',
        top: '-4px',
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        background: '#fff',
        boxShadow: `0 0 10px #fff, 0 0 20px ${colorEnd}`
      }}
    />
  </div>
);

const ExplainableDefense: React.FC = () => {
  return (
    <section id="explainable-defense" className="cyber-grid" style={{ 
      padding: '120px 5%', 
      position: 'relative', 
      overflow: 'hidden',
      background: '#0a0a0a'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '6rem', position: 'relative', zIndex: 10 }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: '3.5rem', 
            marginBottom: '1rem', 
            fontFamily: 'var(--font-heading)',
            fontWeight: '900'
          }}
          className="text-gradient"
        >
          Explainable Defense Pipeline
        </motion.h2>
        <p style={{ 
          color: '#a0a0a0', 
          maxWidth: '700px', 
          margin: '0 auto', 
          fontSize: '1.2rem',
          fontFamily: 'var(--font-main)'
        }}>
          Transparent AI threat detection across the Chakravyu defense layers.
        </p>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'flex-start', 
        gap: '2rem',
        flexWrap: 'wrap',
        position: 'relative',
        zIndex: 5
      }}>
        {cards.map((card, i) => (
          <React.Fragment key={card.id}>
            <FloatingCard card={card} index={i} />
            {i < cards.length - 1 && (
              <div 
                className="desktop-only"
                style={{ alignSelf: 'center', marginBottom: '80px' }}
              >
                <ConnectionLine 
                  colorStart={card.color} 
                  colorEnd={cards[i+1].color} 
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Connection Lines (Desktop CSS) */}
      <style>{`
        @media (min-width: 1200px) {
          .desktop-only .desktop-line-container { display: block; }
          #explainable-defense svg { display: block; }
        }
        @media (max-width: 1199px) {
          .desktop-only { display: none; }
        }
      `}</style>
      
      {/* Background Flowing Particles SVG */}
      <svg 
        style={{ 
          position: 'absolute', 
          top: '60%', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          width: '100%', 
          height: '200px',
          pointerEvents: 'none',
          zIndex: 1
        }}
      >
        <motion.path
          d="M 100 100 Q 400 50 800 100 T 1500 100"
          stroke="rgba(255, 107, 44, 0.05)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </svg>
    </section>
  );
};

export default ExplainableDefense;
