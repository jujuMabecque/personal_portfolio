'use client';

import React from 'react';
import Reveal from './Reveal';
import styles from '../styles/Header.module.css'; // Import the CSS module

const Header = () => (
  <section>
    <div className={styles.container}>
      <div className={styles.verticalLine} />
      <div className={styles.textContainer}>
        <Reveal>
          <h2 className={styles.orangeTitle}>About me</h2>
          </Reveal>
          <br/>
          <Reveal>
          <p className={styles.text}>
            I&rsquo;m a freshly graduated software engineer with a strong foundation in 
            programming and a passion for project management. With a particular interest in the gaming industry, 
            I&rsquo;m eager to apply my skills to create innovative and engaging experiences. Driven by curiosity and a thirst for knowledge, 
            I&rsquo;m committed to continuously learning and growing as I embark on my career.<br /><br />
          </p>
          </Reveal>
          <a 
            className={styles.resumeLink} 
            href="/Julien Mabecque Resume.pdf" 
            download="Julien Mabecque Resume.pdf"
          >
            <Reveal>
            My Resume
            </Reveal>
          </a><br /><br />
        
      </div>
    </div>
  </section>
);

export default Header;
