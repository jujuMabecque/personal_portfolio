'use client';

import React from 'react';
import Reveal from './Reveal';
import styles from '../styles/Hey.module.css'; // Importez le fichier CSS

const Hey = () => {
  return (
    <div className={styles.centeredContainer}>
        <Reveal>
        <h1 className={styles.styledText}>
          Hey, I&rsquo;m Julien
          <span className={styles.pinkDot}>.</span>
        </h1>
        </Reveal>
    </div>
  );
};

export default Hey;
