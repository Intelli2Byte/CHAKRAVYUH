import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroChakra: React.FC = () => {
  const { scrollY } = useScroll();
  const navigate = useNavigate();

  const handleCTAClick = () => {
    navigate('/dashboard/email-scan');
  };
  
  // Vertical Scroll Behavior
  const scale = useTransform(scrollY, [0, 800], [1, 0.8]);
  const opacity = useTransform(scrollY, [0, 800], [1, 0.5]);
  const y = useTransform(scrollY, [0, 800], [0, 100]);

  const rings = [
    { size: 80, duration: 20, dir: 1 },
    { size: 110, duration: 25, dir: 1 },
    { size: 140, duration: 30, dir: -1 },
    { size: 170, duration: 35, dir: 1 },
    { size: 200, duration: 40, dir: -1 },
    { size: 230, duration: 45, dir: 1 },
  ];

  // Typewriter Effect
  const fullText = "Secure Your Digital Realm";
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let current = "";
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        current += fullText[index];
        setDisplayText(current);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '120px 5% 100px',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center'
    }}>
      {/* Background Videos Centered */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, pointerEvents: 'none' }}>
        <div style={{
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          overflow: 'hidden',
          opacity: 0.6
        }}>
          <video autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
            <source src="https://static.vecteezy.com/system/resources/previews/003/394/820/mp4/magic-flame-circle-powerful-energy-multi-fire-element-abstract-object-free-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          overflow: 'hidden',
          opacity: 0.4
        }}>
          <video autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
            <source src="https://static.vecteezy.com/system/resources/previews/021/723/072/mp4/abstract-animated-light-neon-effect-circle-frame-overlay-loop-background-for-presentation-free-video.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Rotating Chakra (Cleaned: No segments/toothpicks) */}
      <motion.div
        style={{
          scale,
          opacity,
          y,
          position: 'absolute',
          width: '500px',
          height: '500px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          filter: 'drop-shadow(0 0 40px rgba(255, 107, 44, 0.4))',
          zIndex: 5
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
              border: '1px solid rgba(255, 107, 44, 0.2)', // Thinner borders
              borderRadius: '50%',
            }}
          />
        ))}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: '80px',
            height: '80px',
            background: 'radial-gradient(circle, #ff6b2c 0%, transparent 70%)',
            borderRadius: '50%',
            boxShadow: '0 0 60px #ff6b2c',
          }}
        />
      </motion.div>

      {/* Text Overlay */}
      <div style={{ zIndex: 20, position: 'relative' }}>
        <motion.h1 
          className="text-gradient"
          style={{ 
            fontSize: '5rem', 
            fontWeight: '700',
            letterSpacing: '0.5rem',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)',
            minHeight: '1.2em'
          }}
        >
          {displayText}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            style={{ borderLeft: '4px solid #fff', marginLeft: '4px' }}
          />
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          style={{ 
            fontSize: '1.2rem', 
            color: '#fff', 
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.8rem',
            marginBottom: '3rem',
            fontFamily: 'var(--font-tech)',
            textShadow: '0 0 10px rgba(255,107,44,0.5)'
          }}
        >
          Inspired by MahaBharata
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3, duration: 0.5 }}
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px #ff6b2c' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCTAClick}
            style={{
              background: '#ff6b2c',
              color: 'white',
              border: 'none',
              padding: '1.2rem 3rem',
              borderRadius: '30px',
              fontWeight: '900',
              cursor: 'pointer',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              letterSpacing: '2px'
            }}
          >
            INITIALIZE DEFENSE
          </motion.button>
        </motion.div>
      </div>

      {/* Glowing Scroll Arrow with Spark Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '5vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 30,
          cursor: 'pointer'
        }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div style={{ position: 'relative' }}>
          {/* Glowing Aura */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              background: '#ff6b2c',
              borderRadius: '50%',
              filter: 'blur(15px)',
              zIndex: -1
            }}
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={48} color="#ff6b2c" strokeWidth={3} />
          </motion.div>
          
          {/* Spark Particles around Arrow */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                x: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 100],
                y: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 100],
                opacity: [0, 0.8, 0],
                scale: [0, 1.2, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '3px',
                height: '3px',
                background: '#ff6b2c',
                borderRadius: '50%',
                boxShadow: '0 0 8px #ff6b2c'
              }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroChakra;
