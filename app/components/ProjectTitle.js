'use client';

import React from 'react';
import styles from '../styles/ProjectTitle.module.css'; // Import the CSS module

const ProjectTitle = ({ text }) => {
  return <h1 className={styles.title}>{text}</h1>;
};

export default ProjectTitle;
