'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image'; // Import Next.js Image component
import styles from '../styles/PopupContentProject1.module.css'; // Import CSS styles

const PopupContentProject1 = () => {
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

  const tacheImages = [
    { src: '/tache5.png', top: -5, left: 85, size: 45, rotation: 30, width: 1000, height: 1000 },
    { src: '/tache4.png', top: 108, left: 10, size: 60, rotation: 100, width: 1000, height: 1000 },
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
      <h2 className={styles.title}>FitRide</h2>
      <p className={styles.fullWidthParagraph}>
        FitRide was developed as part of a collaborative project between a team of five students
        and a leading French sports equipment retailer. The project&rsquo;s main objective was to
        design an innovative solution for detecting improper posture while riding a bike.
        By identifying incorrect positioning, the system would notify the user and provide
        actionable tips to correct their posture, such as adjusting the bike seat height.
        This project was particularly relevant as proper bike posture is crucial for preventing
        injuries and enhancing overall riding efficiency.
      </p>

      <hr className={styles.horizontalLine} />

      <div className={styles.imageParagraphWrapper}>
        <Image
          src="/mediapipeLogo.png"
          alt="FitRide Image"
          className={styles.fitrideImage}
          width={550}
          height={300}
        />
        <div className={styles.greenRect}>
          <p>
            To achieve high-fidelity pose detection, we leveraged MediaPipe, an open-source
            framework developed by Google that specializes in real-time computer vision.
            MediaPipe provided us with the necessary tools to detect and analyze body posture
            accurately while the user was cycling. The backend of our solution was built using Flask,
            a lightweight web framework that enabled us to create a highly responsive web API.
            This architecture allowed for quick and efficient processing of posture data,
            ensuring that the system could alert users in real-time as they rode their bikes.
          </p>
        </div>
      </div>

      <hr className={styles.horizontalLine} />

      <div className={`${styles.imageParagraphWrapper} ${styles.imageRight}`}>
        <Image
          src="/MediaPipe-pose-BlazePose-Topology.png"
          alt="MediaPipe Pose Image"
          className={styles.mediapipeImage}
          width={500}
          height={300}
        />
        <p>
          In our FitRide solution, we focused on detecting specific keypoints of the body
          that are most relevant to cycling posture. As illustrated in the accompanying image,
          these keypoints include the shoulder, elbow, wrist, hip, and knee.
          By tracking these points, the system could accurately assess whether the user&rsquo;s posture
          was optimal or needed adjustment. For instance, if the system detected that the rider&rsquo;s
          knees were too extended or the back was hunched, it would suggest corrective measures such
          as changing the bike seat height or adjusting handlebar positioning. This targeted approach
          ensured that the feedback provided to the user was both precise and practical.
        </p>
      </div>

      
    </div>
  );
};

export default PopupContentProject1;
