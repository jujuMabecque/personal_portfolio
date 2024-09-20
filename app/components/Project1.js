'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PopupContentProject1 from './PopupContentProject1';
import styles from '../styles/Project1.module.css';

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="rgb(39,89,45)" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#B2CEA4" stroke="none" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16L16 8M8 8l8 8" />
  </svg>
);

const Popup = ({ onClose }) => (
  <div className={styles.PopupBackdrop} onClick={onClose}>
    <motion.div
      className={styles.PopupContainer}
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.3 }}
    >
      <PopupContentProject1 />
      <button className={styles.CloseButton} onClick={onClose}>
        <CloseIcon />
      </button>
    </motion.div>
  </div>
);

const Project1 = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsClient(true);
    }
  }, []);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  if (!isClient) {
    return null;
  }

  return (
    <>
      <motion.div
        className={styles.CardContainer}
        whileHover={{ scale: 1.05 }}
        onMouseEnter={(e) => {
          const imageElement = e.currentTarget.querySelector(`.${styles.ProjectImage}`);
          const overlayElement = e.currentTarget.querySelector(`.${styles.Overlay}`);
          const gradientElement = e.currentTarget.querySelector(`.${styles.GradientOverlay}`);
          const contentElement = e.currentTarget.querySelector(`.${styles.CardContent}`);

          if (imageElement && overlayElement && gradientElement && contentElement) {
            imageElement.style.transform = 'rotateY(0deg)';
            overlayElement.style.transform = 'rotateY(0deg)';
            gradientElement.style.transform = 'rotateY(0deg)';
            contentElement.style.transform = 'rotateY(0deg)';
            overlayElement.style.opacity = 0;
            gradientElement.style.opacity = 1;
            contentElement.style.opacity = 1;
          }
        }}
        onMouseLeave={(e) => {
          const imageElement = e.currentTarget.querySelector(`.${styles.ProjectImage}`);
          const overlayElement = e.currentTarget.querySelector(`.${styles.Overlay}`);
          const gradientElement = e.currentTarget.querySelector(`.${styles.GradientOverlay}`);
          const contentElement = e.currentTarget.querySelector(`.${styles.CardContent}`);

          if (imageElement && overlayElement && gradientElement && contentElement) {
            imageElement.style.transform = 'rotateY(65deg)';
            overlayElement.style.transform = 'rotateY(65deg)';
            gradientElement.style.transform = 'rotateY(65deg)';
            contentElement.style.transform = 'rotateY(65deg)';
            overlayElement.style.opacity = 1;
            gradientElement.style.opacity = 0;
            contentElement.style.opacity = 0;
          }
        }}
      >
        <img
          className={styles.ProjectImage}
          src="/fitRideLogo2.png"
          alt="Fitride Project"
        />
        <div className={styles.Overlay} />
        <div className={styles.GradientOverlay} />
        <div className={styles.CardContent}>
          <h3 className={styles.CardTitle}>FitRide</h3>
          <p className={styles.CardDescription}>
            A partnership project with the French leader of sports equipment provider for a pose detection solution.
          </p>
          <button className={styles.CardButton} onClick={handleOpenPopup}>Learn More</button>
        </div>
      </motion.div>
      <AnimatePresence>{isPopupOpen && <Popup onClose={handleClosePopup} />}</AnimatePresence>
    </>
  );
};

export default Project1;
