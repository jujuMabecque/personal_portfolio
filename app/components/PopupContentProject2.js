'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image'; // Import the Next.js Image component
import styles from '../styles/PopupContentProject2.module.css'; // Import the CSS module

const PopupContentProject2 = () => {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [documentHeight, setDocumentHeight] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        setDocumentHeight(document.documentElement.scrollHeight);
      };

      handleResize(); // Initial call to set the document height
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, []);

  const handleImageClick = (index) => {
    if (index !== 0) {
      setEnlargedImage(index === enlargedImage ? null : index);
    }
  };

  const tacheImages = [
    { src: '/tache1.png', top: -9, left: 5, size: 100, rotation: 45, width: 200, height: 200 },
    { src: '/tache5.png', top: 92, left: 0, size: 70, rotation: 110, width: 150, height: 150 },
    { src: '/tache5.png', top: 92, left: 21, size: 45.5, rotation: 10, width: 150, height: 150 },
    { src: '/tache6.png', top: 45, left: 85, size: 55, rotation: 88, width: 200, height: 200 }
  ];

  return (
    <div className={styles.contentWrapper}>
      <div className={styles.tacheContainer}>
        {documentHeight > 0 && tacheImages.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt={`Tache ${index + 1}`}
            className={styles.tacheImage}
            style={{
              top: `${image.top}%`,
              left: `${image.left}vw`,
              width: `${image.size}%`,
              transform: `translate(-50%, -50%) rotate(${image.rotation}deg)`
            }}
            width={image.width}
            height={image.height}
          />
        ))}
      </div>

      <h2>WonderFood AI</h2>

      <p>
        Wonderfood AI is a groundbreaking web application designed to help restaurants and food service providers 
        reduce their carbon footprint while optimizing their operations. Developed by a team of eight students, 
        this project has garnered significant recognition, winning second place in our school’s annual innovation contest.
      </p>

      <div className={styles.centeredImage}>
        <Image 
          src="/WonderfoodGoal.png" 
          alt="Explanation Image" 
          className={styles.nonClickable} 
          layout="intrinsic"
          width={600} 
          height={400} 
        />
      </div>

      <hr className={styles.horizontalLine} />

      <div className={`${styles.imageParagraphWrapper} ${styles.imageRight}`}>
        <Image
          src="/WonderfoodMainMenu.jpg"
          alt="Main Menu"
          onClick={() => handleImageClick(1)}
          layout="intrinsic"
          width={600}
          height={400}
        />
        <p>
          The Ecoboard is the central dashboard of the Wonderfood AI application, offering a comprehensive overview of key 
          performance metrics crucial for managing a food business’s environmental and economic impact.
        </p>
      </div>

      <hr className={styles.horizontalLine} />

      <div className={styles.greenRect}>
        <Image
          src="/WonderfoodMealEng.jpg"
          alt="Meal Engineering"
          className={styles.mealEngineeringImage}
          onClick={() => handleImageClick(2)}
          layout="intrinsic"
          width={600}
          height={400}
        />
        <p>
          The Meal Engineering feature is a core component of Wonderfood AI, designed to assist users in optimizing 
          their menu offerings for both economic and environmental benefits.
        </p>
      </div>

      {enlargedImage !== null && (
        <>
          <div className={styles.backdrop} onClick={() => setEnlargedImage(null)} />
          <Image
            src={[
              '/WonderfoodGoal.png',
              '/WonderfoodMainMenu.jpg',
              '/WonderfoodMealEng.jpg',
            ][enlargedImage]}
            alt="Enlarged View"
            className={styles.enlarged}
            layout="intrinsic"
            width={1200}
            height={800}
            onClick={() => setEnlargedImage(null)}
          />
        </>
      )}
    </div>
  );
};

export default PopupContentProject2;
