'use client';

import React, { useEffect, useState } from 'react';
import Project1 from './Project1';
import Project2 from './Project2';
import Project3 from './Project3';
import Project4 from './Project4';
import styles from '../styles/ProjectsSection.module.css';  // Import the new CSS file

const ProjectsSection = () => {
  const [showLine, setShowLine] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setShowLine(true);
      } else {
        setShowLine(false);
      }
    };

    // This will only run on the client side
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="container">
      {typeof window !== 'undefined' && showLine && <div className="green-line"></div>}
      <div className="projects-container">
        <Project1 />
        <Project2 />
        <Project3 />
        <Project4 />
      </div>
    </div>
  );
};

export default ProjectsSection;
