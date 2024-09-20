'use client';

import React, { useState, useEffect } from 'react';
import styles from '../styles/ScrollProgress.module.css'; // Import the CSS module

const ScrollProgress = () => {
  const [scrollTop, setScrollTop] = useState(0);

  const onScroll = () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    setScrollTop(scrolled);
  };

  useEffect(() => {
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={styles.progressBarContainer}>
      <div
        className={styles.progressBar}
        style={{ height: `${scrollTop}%` }} // Inline style for dynamic height
      />
    </div>
  );
};

export default ScrollProgress;
