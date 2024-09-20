'use client';

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import styles from '../styles/Contact.module.css'; // Import the CSS file

const Contact = () => {
  useEffect(() => {
    AOS.init(); // Initialize AOS library for animations

    const handleScroll = () => {
      const line = document.getElementById('green-line');
      if (line && isInViewport(line)) {
        // Remove animation class to reset
        line.classList.remove(styles.animateLine);
        void line.offsetWidth; // Trigger reflow
        // Add animation class again to restart animation
        line.classList.add(styles.animateLine);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial check in case the line is in view on page load
    handleScroll();

    // Clean up function to remove event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Helper function to check if an element is in the viewport
  const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  };

  useEffect(() => {
    document.body.classList.add(styles.overflowHidden);

    // Clean up function to remove class
    return () => {
      document.body.classList.remove(styles.overflowHidden);
    };
  }, []);

  return (
    <>
      <div id="green-line" className={styles.greenLine} />
      <div className={styles.container}>
        <h2 className={styles.title}>Contact</h2>
        <div className={styles.section}>
          <p>Phone Number: +33 6 98 72 03 50</p>
          <div className={styles.verticalBar} />
        </div>
        <div className={styles.section}>
          <p>Email: julien.mabecque@hotmail.com</p>
          <div className={styles.verticalBar} />
        </div>
        <div className={styles.section}>
          <a href="https://www.linkedin.com/in/julien-mabecque/">linkedin: julien-mabecque</a>
          <div className={styles.verticalBar} />
        </div>
        <div className={styles.section}>
          <p>Location: Paris, France</p>
          <div className={styles.verticalBar} />
        </div>
      </div>
    </>
  );
};

export default Contact;
