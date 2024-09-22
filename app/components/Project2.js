'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PopupContentProject2 from './PopupContentProject2';
import styles from '../styles/Project.module.css';
import Image from 'next/image';

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="rgb(39,89,45)" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#B2CEA4" stroke="none" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16L16 8M8 8l8 8" />
  </svg>
);

const Popup = ({ onClose }) => (
  <div className={styles.popupBackdrop} onClick={onClose}>
    <motion.div
      className={styles.popupContainer}
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.3 }}
    >
      <PopupContentProject2 />
      <button className={styles.closeButton} onClick={onClose}>
        <CloseIcon />
      </button>
    </motion.div>
  </div>
);

const Project2 = () => {
  const [isClient, setIsClient] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  if (!isClient) {
    return null; // Prevents rendering on the server side
  }

  return (
    <>
      <motion.div
        className={styles.cardContainer}
        whileHover={{ scale: 1.05 }}
        onMouseEnter={(e) => {
          const imageElement = e.currentTarget.querySelector(`.${styles.projectImage}`);
          const overlayElement = e.currentTarget.querySelector(`.${styles.overlay}`);
          const gradientElement = e.currentTarget.querySelector(`.${styles.gradientOverlay}`);
          const contentElement = e.currentTarget.querySelector(`.${styles.cardContent}`);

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
          const imageElement = e.currentTarget.querySelector(`.${styles.projectImage}`);
          const overlayElement = e.currentTarget.querySelector(`.${styles.overlay}`);
          const gradientElement = e.currentTarget.querySelector(`.${styles.gradientOverlay}`);
          const contentElement = e.currentTarget.querySelector(`.${styles.cardContent}`);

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
        <Image
          className={styles.projectImage}
          src="/WonderfoodLogo.png"
          alt="WonderFood AI"
          width={550}
          height={300}
        />
        <div className={styles.overlay} />
        <div className={styles.gradientOverlay} />
        <div className={styles.cardContent}>
          <h3 className={styles.cardTitle}>WonderFood AI</h3>
          <p className={styles.cardDescription}>
            An AI powered solution to reduce restaurants carbon footprint
          </p>
          <button className={styles.cardButton} onClick={handleOpenPopup}>
            See More
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isPopupOpen && <Popup onClose={handleClosePopup} />}
      </AnimatePresence>
    </>
  );
};

export default Project2;
