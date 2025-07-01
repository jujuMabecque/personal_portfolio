'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import styles from '../styles/InfoCard.module.css'; // Import the CSS module

const InfoCard = ({ title, hoverTitle, description, hoverImageSrc }) => {
  const hoverContentRef = useRef(null);
  const initialContentRef = useRef(null);

  const handleMouseEnter = () => {
    hoverContentRef.current.style.opacity = '0';
    initialContentRef.current.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    hoverContentRef.current.style.opacity = '1';
    initialContentRef.current.style.opacity = '0';
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.dottedBorder} />

      <div
        className={styles.buttonContainer}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className={styles.hoverContent} ref={hoverContentRef}>
          <h3 className={styles.hoverTitle}>{hoverTitle}</h3>
          <div className={styles.hoverImageWrapper}>
            <Image
            src={hoverImageSrc}
            alt="Hover Description Image"
            width={750}
            height={250}
            style={{
              objectFit: "contain",
              height: "100px",
              width: "auto",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />
          </div>
          <p className={styles.readMore}>Read more</p>
        </div>

        <div className={styles.initialContent} ref={initialContentRef}>
          <h2 className={styles.initialTitle}>{title}</h2>
          {description.map((item, index) => (
            <p className={styles.description} key={index}>{item}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
