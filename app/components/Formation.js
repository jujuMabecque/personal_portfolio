'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Ensure to import the CSS styles
import styles from '../styles/Formation.module.css'; // Import the CSS module

function Formation() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const formationRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1500
    });

    const handleScroll = () => {
      if (formationRef.current) {
        const rect = formationRef.current.getBoundingClientRect();
        const isVisible = rect.top <= window.innerHeight && rect.bottom >= 0;

        if (isVisible && !hasAnimated) {
          setHasAnimated(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial check in case the component is in view on page load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasAnimated]);

  return (
    <div className={styles.container}>
      <div
        className={styles.formationContainer}
        ref={formationRef}
        data-aos={hasAnimated ? "fade-up" : undefined} // Only add animation on first view
      >
        <div className={styles.column}>
          <h2 className={styles.title}>
            <Image 
              src="/University-Square-Academic-Cap-PNG-Free-Download.png" 
              alt="Graduation Hat" 
              width={32}
              height={32}
              layout="intrinsic"
            />
            Education
          </h2>
          <p className={styles.textContent}>
            Master Software engineer<br />
            EFREI<br />
            2019-2024<br /><br />
            International semester<br />
            STAFFORDSHIRE UNIVERSITY<br />
            2021
          </p>
        </div>
        <div className={styles.column}>
          <h2 className={styles.title}>
            <Image 
              src="/rouage-png-8.png" 
              alt="Gear Icon" 
              width={32}
              height={32}
              layout="intrinsic"
            />
            Skills
          </h2>
          <p className={styles.textContent}>
            Programming languages: C, C++, python, java, JS, php <br /><br />
            Project management software: Github, Git, Notion, Jira, Miro<br /><br />
            Languages: French - Native language <br />English - fluent - TOEIC 920
          </p>
        </div>
      </div>
    </div>
  );
}

export default Formation;
