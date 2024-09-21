'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '../styles/Background.module.css';  // Import the CSS file

const images = [
  { src: '/tache1.png', top: 0, left: 95, size: 60, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache2.png', top: 27.5, left: 90, size: 50, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache1.png', top: 40, left: 45, size: 80, rotation: 15, width: 1600, height: 1000 },
  { src: '/tache4.png', top: 52, left: 11, size: 35, rotation: 30, width: 1600, height: 1000 },
  { src: '/tache5.png', top: 88, left: 55, size: 40, rotation: 90, width: 1600, height: 1000 },
  { src: '/tache6.png', top: 74, left: 94, size: 65, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache7.png', top: 24, left: 92, size: 15, rotation: -15, width: 800, height: 500 },
  { src: '/tache8.png', top: 103, left: -2, size: 35, rotation: 0, width: 800, height: 500 },
  { src: '/tache9.png', top: 17, left: 0, size: 40, rotation: 15, width: 800, height: 500 },
];

const Background = () => {
  const [documentHeight, setDocumentHeight] = useState(null);  // Initialize with null to avoid SSR issues

  useEffect(() => {
    if (typeof window !== 'undefined') {  // Only run on the client side
      const handleResize = () => {
        // Add a small buffer to ensure we capture the entire page
        const fullHeight = Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
          document.documentElement.offsetHeight,
          document.body.offsetHeight
        );
        setDocumentHeight(fullHeight + 400);  // Adding 100px buffer
      };

      handleResize();  // Initial call to set the document height
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, []);

  return (
    <div className={styles.container} style={{ height: documentHeight ? `${documentHeight}px` : '100vh' }}>
      {documentHeight && (  // Render only after documentHeight is set
        <div className={styles.imagesContainer}>
          {images.map((image, index) => (
            <Image
              key={index}
              src={image.src}
              alt={`Background shape ${index + 1}`}
              style={{
                top: `${image.top}%`,
                left: `${image.left}%`,
                width: `${image.size}%`,
                transform: `translate(-50%, -50%) rotate(${image.rotation}deg)`
              }}
              width={image.width}  // Set the width
              height={image.height}  // Set the height
              priority={true}  // Ensure images load eagerly
              className={styles.imageWrapper}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Background;
