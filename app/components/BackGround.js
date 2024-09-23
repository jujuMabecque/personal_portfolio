'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '../styles/Background.module.css';  // Import the CSS file

const images = [
  { src: '/tache1.png', top: 0, left: 95, size: 60, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache2.png', top: 29.5, left: 90, size: 50, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache1.png', top: 40, left: 45, size: 80, rotation: 15, width: 1600, height: 1000 },
  { src: '/tache4.png', top: 52, left: 11, size: 35, rotation: 30, width: 1600, height: 1000 },
  { src: '/tache5.png', top: 88, left: 55, size: 40, rotation: 90, width: 1600, height: 1000 },
  { src: '/tache6.png', top: 74, left: 94, size: 65, rotation: 0, width: 1600, height: 1000 },
  { src: '/tache7.png', top: 26, left: 92, size: 15, rotation: -15, width: 800, height: 500 },
  { src: '/tache8.png', top: 103, left: -2, size: 35, rotation: 0, width: 800, height: 500 },
  { src: '/tache9.png', top: 17, left: 0, size: 40, rotation: 15, width: 800, height: 500 },
];

const Background = () => {
  const [documentHeight, setDocumentHeight] = useState(null);  // Initialize with null to avoid SSR issues

  useEffect(() => {
    const calculateHeight = () => {
      if (typeof window !== 'undefined') {
        const fullHeight = Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight,
          document.body.offsetHeight,
          document.documentElement.offsetHeight,
          document.documentElement.clientHeight,
          window.innerHeight
        );
        setDocumentHeight(fullHeight);
      }
    };

    const handleResize = () => {
      // Delay the resize calculation to ensure the page has fully adjusted
      setTimeout(calculateHeight, 100);
    };

    calculateHeight();  // Set the height on component load
    window.addEventListener('resize', handleResize);  // Recalculate on window resize

    // Recalculate after all elements are fully loaded
    window.addEventListener('load', calculateHeight);

    // Observe changes in DOM to catch late dynamic content that changes the page height
    const observer = new MutationObserver(() => {
      handleResize();  // Adjust the height when the DOM changes
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', calculateHeight);
      observer.disconnect();  // Cleanup observer
    };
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
