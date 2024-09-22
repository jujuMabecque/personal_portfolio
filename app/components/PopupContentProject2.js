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
    { src: '/tache1.png', top: -9, left: 5, size: 100, rotation: 45, width: 1000, height: 1000 },
    { src: '/tache5.png', top: 92, left: 0, size: 70, rotation: 110, width: 1000, height: 1000 },
    { src: '/tache5.png', top: 92, left: 21, size: 45.5, rotation: 10, width: 1000, height: 1000 },
    { src: '/tache6.png', top: 45, left: 85, size: 55, rotation: 88, width: 1000, height: 1000 }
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

      <p className={styles.intro}>
        Wonderfood AI is a groundbreaking web application designed to help restaurants and food service providers 
        reduce their carbon footprint while optimizing their operations. Developed by a team of eight students, 
        this project has garnered significant recognition, winning second place in our school&rsquo;s annual innovation contest. 
        The application offers tailored solutions for various types of food businesses, from restaurants to bakeries, 
        providing them with essential tools to manage both their environmental impact and economic performance.
        <br /><br />
        As highlighted in the accompanying images, the food service industry is a significant contributor to greenhouse 
        gas emissions, with one-third of such emissions originating from our food consumption. This issue is of particular 
        concern given the global challenge of climate change. In France, laws like the Garrot Law, AGEC Law, and LTECV Law 
        are encouraging businesses to adopt more sustainable practices. Wonderfood AI aligns with these legislative efforts 
        by offering a solution that helps businesses meet their environmental obligations while also positioning them as leaders 
        in sustainability.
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
          className={styles.mainMenuImage}
          onClick={() => handleImageClick(1)}
          layout="intrinsic"
          width={600}
          height={400}
        />
        <p>
          The Ecoboard is the central dashboard of the Wonderfood AI application, offering a comprehensive overview of key 
          performance metrics crucial for managing a food business&rsquo;s environmental and economic impact. As seen in the image, 
          the Ecoboard displays vital data such as emissions levels, customer growth, and CO2 evolution. It also tracks 
          the restaurant&rsquo;s progress towards obtaining a &quot;Premium Label&quot; certification, which is awarded for achieving 
          specific carbon emission reduction targets. The Ecoboard enables users to monitor their performance in real-time, 
          providing actionable insights that can help them make informed decisions to enhance both their sustainability 
          efforts and business outcomes.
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
          their menu offerings for both economic and environmental benefits. This feature allows users to input various 
          ingredients and receive AI-generated insights on how these choices impact their carbon footprint and other key metrics. 
          The goal is to empower food businesses to create menus that are not only delicious and cost-effective but also 
          sustainable and environmentally friendly. This tool is particularly valuable for chefs and restaurant managers 
          looking to innovate in the kitchen while aligning with global sustainability goals.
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
