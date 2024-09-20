import React from 'react';
//import Reveal from './Reveal';
import styles from '../styles/Header.module.css'; // Import the CSS module

const Header = () => (
  <section>
    <div className={styles.container}>
      <div className={styles.verticalLine} />
      <div className={styles.textContainer}>
        
          <h2 className={styles.orangeTitle}>About me</h2><br />
        
        
          <p className={styles.text}>
            I&rsquo;m a freshly graduated software engineer with a strong foundation in 
            programming and a passion for project management. With a particular interest in the gaming industry, 
            I&rsquo;m eager to apply my skills to create innovative and engaging experiences. Driven by curiosity and a thirst for knowledge, 
            I&rsquo;m committed to continuously learning and growing as I embark on my career.<br /><br />
          </p>
        
          <a 
            className={styles.resumeLink} 
            href="/resumeJulienMabecque.pdf" 
            download="resumeJulienMabecque.pdf"
          >
            My Resume
          </a><br /><br />
        
      </div>
    </div>
  </section>
);

export default Header;
