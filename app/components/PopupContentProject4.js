'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import styles from '../styles/PopupContentProject4.module.css'; // Import the CSS stylesheet

const PopupContentProject4 = () => {
  const videoRefs = useRef([]);
  const [documentHeight, setDocumentHeight] = useState(0);
  const [enlargedIndex, setEnlargedIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setDocumentHeight(document.documentElement.scrollHeight);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMediaClick = (index, type) => {
    if (enlargedIndex === index) {
      if (type === 'video') {
        const video = videoRefs.current[index - 3];
        if (video) {
          if (video.paused) {
            video.play();
            setIsPlaying(true);
          } else {
            video.pause();
            setIsPlaying(false);
          }
        }
      } else {
        setEnlargedIndex(null);
      }
    } else {
      setEnlargedIndex(index);
      if (type === 'video') {
        setIsPlaying(false);
      }
    }
  };

  const handleBackdropClick = () => {
    setEnlargedIndex(null);
    setIsPlaying(false);
  };

  const tacheImages = [
    { src: '/tache1.png', top: -1, left: -1, size: 50, rotation: 0, width: 150, height: 150 },
    { src: '/tache2.png', top: 65, left: 85, size: 60, rotation: 20, width: 150, height: 150 },
    { src: '/tache7.png', top: 72, left: -1, size: 30, rotation: 80, width: 150, height: 150 },
  ];

  return (
    <div className={`content-wrapper ${enlargedIndex !== null ? 'enlarged' : ''}`}>
      <div className="tache-container">
        {documentHeight > 0 && tacheImages.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt={`Tache ${index + 1}`}
            className="tache-image"
            style={{
              '--top': `${image.top}%`,
              '--left': `${image.left}vw`,
              '--size': `${image.size}%`,
              '--rotation': `${image.rotation}deg`
            }}
            width={150}
            height={150}
          />
        ))}
      </div>

      <h2>Game Engine Project</h2>

      <p>This project is a 3D game engine built entirely from scratch...</p>

      <hr className="horizontal-line" />

      <p>The engine’s capabilities are well illustrated through...</p>

      <div className="rectangle-background">
        <div className="image-gallery">
          <Image
            src="/engineDesertScene.png"
            alt="Desert Scene"
            onClick={() => handleMediaClick(0, 'image')}
            layout="intrinsic"
            width={600}
            height={400}
          />
          <Image
            src="/engineDesertScene2.png"
            alt="Desert Scene 2"
            onClick={() => handleMediaClick(1, 'image')}
            layout="intrinsic"
            width={600}
            height={400}
          />
          <Image
            src="/engineDesertScene3.png"
            alt="Desert Scene 3"
            onClick={() => handleMediaClick(2, 'image')}
            layout="intrinsic"
            width={600}
            height={400}
          />
        </div>
      </div>

      <hr className="horizontal-line" />

      {/* The rest of the JSX code remains unchanged */}
    </div>
  );
};

export default PopupContentProject4;
