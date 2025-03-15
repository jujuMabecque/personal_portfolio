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
            programming and a passion for project management. With a particular interest in software development, 
            I&rsquo;m eager to apply my skills to create efficient and innovative solutions. Driven by curiosity and a strong desire to solve complex problems,  
            I&rsquo;m committed to continuously learning and  improving as I embark on my career in the tech industry. My goal is to contribute to meaningful projects and help drive success within a dynamic and forward-thinking team. <br /><br />
          </p>
          </Reveal>
          <a 
            className={styles.resumeLink} 
            href="/Julien Mabecque Resume.pdf" 
            download="Julien Mabecque Resume.pdf"
          >
            <Reveal>
            Download my resume
            </Reveal>
          </a><br /><br />
        
      </div>
    </div>
  </section>
);

export default Header;
