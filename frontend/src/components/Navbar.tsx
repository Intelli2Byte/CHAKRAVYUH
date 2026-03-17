import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        type: 'spring',
        stiffness: 120,
        damping: 20
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '0.8rem 2rem' : '1.5rem 2rem',
        background: isScrolled ? 'rgba(10, 10, 10, 0.7)' : 'rgba(10, 10, 10, 0.2)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        transition: 'padding 0.4s cubic-bezier(0.4, 0, 0.2, 1), background 0.4s ease, border-bottom 0.4s ease',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{ 
          fontSize: '1.2rem', 
          fontWeight: '700', 
          color: '#fff', 
          letterSpacing: '0.4rem',
          fontFamily: 'var(--font-heading)',
          cursor: 'pointer',
          textShadow: '0 0 10px rgba(255,255,255,0.3)'
        }}>
          CHAKRAVYUH
        </div>
      </Link>
      <div style={{ 
        display: 'flex', 
        gap: '2.5rem', 
        color: '#fff', 
        fontFamily: 'var(--font-tech)', 
        fontSize: '0.7rem',
        fontWeight: '400',
        letterSpacing: '0.1rem'
      }}>
        <MotionLink to="/dashboard/email-scan" whileHover={{ color: '#ff6b2c', y: -2 }} style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }}>1) Check Mail</MotionLink>
        <MotionLink to="/dashboard/url-analysis" whileHover={{ color: '#ff6b2c', y: -2 }} style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }}>2) Analyze Websites</MotionLink>
        <MotionLink to="/dashboard/deepfake-detection" whileHover={{ color: '#ff6b2c', y: -2 }} style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }}>3) Deepfake Calls / Videos</MotionLink>
        <MotionLink to="/dashboard/prompt-injection" whileHover={{ color: '#ff6b2c', y: -2 }} style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }}>4) Prompt injection</MotionLink>
      </div>
    </motion.nav>
  );
};

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        right: '2px',
        top: 0,
        bottom: 0,
        width: '4px',
        background: 'linear-gradient(to bottom, transparent, #ff6b2c)',
        transformOrigin: '0% 0%',
        scaleY,
        zIndex: 2000,
      }}
    />
  );
};

export default Navbar;
