'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PopupContentProject3 from './PopupContentProject3';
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
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.3 }}
      className={styles.popupContainer}
    >
      <PopupContentProject3 />
      <button className={styles.closeButton} onClick={onClose}>
        <CloseIcon />
      </button>
    </motion.div>
  </div>
);

const Project3 = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true); // Set to true once the component is mounted
  }, []);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  if (!isMounted) return null; // Prevent rendering on the server side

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
            overlayElement.style.opacity = 0; // Hide the overlay on hover
            gradientElement.style.opacity = 1; // Show the gradient on hover
            contentElement.style.opacity = 1; // Show the content on hover
          } else {
            console.error('Elements not found:', { imageElement, overlayElement, gradientElement, contentElement });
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
            overlayElement.style.opacity = 1; // Show the overlay when not hovered
            gradientElement.style.opacity = 0; // Hide the gradient when not hovered
            contentElement.style.opacity = 0; // Hide the content when not hovered
          } else {
            console.error('Elements not found:', { imageElement, overlayElement, gradientElement, contentElement });
          }
        }}
      >
        <Image
          className={styles.projectImage}
          src="/UnrealLogo.png"
          alt="Unreal Engine projects"
          width={550}
          height={300}
        />
        <div className={styles.overlay} />
        <div className={styles.gradientOverlay} />
        <div className={styles.cardContent}>
          <h3 className={styles.cardTitle}>Unreal Engine projects</h3>
          <p className={styles.cardDescription}>
            A brief view of some Unreal Engine projects I&rsquo;ve made
          </p>
          <button className={styles.cardButton} onClick={handleOpenPopup}>Learn More</button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isPopupOpen && <Popup onClose={handleClosePopup} />}
      </AnimatePresence>
    </>
  );
};

export default Project3;
