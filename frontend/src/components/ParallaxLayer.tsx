import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

const ParallaxLayer: React.FC<ParallaxProps> = ({ children, speed = 0.5, className, style }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 5000], [0, -5000 * (speed - 1)]);

  return (
    <motion.div style={{ ...style, y }} className={className}>
      {children}
    </motion.div>
  );
};

export default ParallaxLayer;
