import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, User, MessageSquare } from 'lucide-react';

const ContactForm: React.FC = () => {
  const emailRecipient = "charavyuh.ai@gmail.com";

  return (
    <section id="contact" style={{ padding: '80px 20px', position: 'relative' }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '3rem',
        borderRadius: '24px',
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 107, 44, 0.2)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gradient"
            style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}
          >
            Get In Touch
          </motion.h2>
          <p style={{ color: '#a0a0a0' }}>
            We're here to secure your digital future. Reach out at <strong>{emailRecipient}</strong> or use the form below.
          </p>
        </div>

        <form style={{ display: 'grid', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: '#ff6b2c' }} />
              <input
                type="text"
                placeholder="Your Name"
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 3rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: '#ff6b2c' }} />
              <input
                type="email"
                placeholder="Your Email"
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 3rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>
          
          <div style={{ position: 'relative' }}>
            <MessageSquare size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: '#ff6b2c' }} />
            <textarea
              placeholder="Your Message"
              rows={5}
              style={{
                width: '100%',
                padding: '1rem 1rem 1rem 3rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: 'white',
                outline: 'none',
                fontFamily: 'inherit',
                resize: 'none'
              }}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(255, 107, 44, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: '1rem',
              background: '#ff6b2c',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '900',
              fontFamily: 'var(--font-heading)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              letterSpacing: '1px'
            }}
          >
            <Send size={18} />
            Transmit Message
          </motion.button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
