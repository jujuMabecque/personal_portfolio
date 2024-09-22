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
    { src: '/tache1.png', top: -1, left: -1, size: 50, rotation: 0, width: 1000, height: 1000 },
    { src: '/tache2.png', top: 65, left: 85, size: 60, rotation: 20, width: 1000, height: 1000 },
    { src: '/tache7.png', top: 72, left: -1, size: 30, rotation: 80, width: 1000, height: 1000 },
  ];

  return (
    <div className={`${styles.contentWrapper} ${enlargedIndex !== null ? 'enlarged' : ''}`}>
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
              transform: `translate(-50%, -50%) rotate(${image.rotation}deg)`,
            }}
            width={image.width}
            height={image.height}
          />
        ))}
      </div>

      <h2>Game Engine Project</h2>

      <p>
        This project is a 3D game engine built entirely from scratch in C++ using DirectX 11. Still a work in progress,
        the engine already supports the fundamental functionalities required to create a 3D environment, including
        buffer management, shaders, lighting, textures, material and mesh handling. This project not only showcases my
        proficiency in C++ but also demonstrates my ability to work on complex, low-level systems that are essential for
        game development. Developing this engine has been an excellent way to deepen my understanding of the intricacies
        involved in creating 3D graphics and real-time rendering.
      </p>

      <hr className={styles.horizontalLine} />

      <p>
        The engine&rsquo;s capabilities are well illustrated through a series of images depicting a desert scene. This scene
        is a showcase of how the engine handles textures, materials, and 3D mesh creation. The engine allows for
        importing .obj files, enabling the addition of various objects to the scene easily. The images also highlight
        the engine&rsquo;s lighting management, showing how different light sources interact with the environment and objects,
        giving depth to the scene.
      </p>

      <div className={styles.greenRect}>
        <div className={styles.imageGallery}>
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

      <hr className={styles.horizontalLine} />

      <div className={`${styles.imageParagraphWrapper} ${styles.imageRight}`}>
        <video
          src="/Demo GameEngine Earth.mp4"
          ref={(el) => (videoRefs.current[0] = el)} // Assign the first video reference
          onClick={() => handleMediaClick(3, 'video')}
        />
        <p>
          Another key feature of the engine is its ability to handle complex textures and lighting effects, as
          demonstrated in a video of a rotating 3D Earth. The engine renders not only the Earth&rsquo;s surface but also adds
          layers of clouds that rotate independently, creating a dynamic and realistic atmosphere. The sunlight is
          accurately simulated, reflecting off the oceans due to the normal mapping on the Earth&rsquo;s surface. When the
          Earth rotates into darkness, the night texture becomes visible, displaying illuminated cities, which adds to
          the realism of the scene.
        </p>
      </div>

      <hr className={styles.horizontalLine}/>

      {/* Video 2 - Left Aligned */}
      <div className={styles.imageParagraphWrapper}>
        <video
          src="/demoGameEngineSpaceGame.mp4"
          ref={(el) => (videoRefs.current[1] = el)} // Assign the second video reference
          onClick={() => handleMediaClick(4, 'video')}
        />
        <div className={styles.greenRect}>
          <p>
            To further test and demonstrate the engine&rsquo;s capabilities, a short game was developed where the player pilots
            a spaceship through an asteroid field. The game features responsive camera mechanics that adjust the camera&rsquo;s
            distance based on the spaceship&rsquo;s speed, creating a smooth and dynamic visual experience. Combined with the
            spaceship&rsquo;s rotational movement when turning, the gameplay feels fluid and immersive, showing the engine&rsquo;s
            potential for creating engaging and responsive game environments.
          </p>
        </div>
      </div>

      {/* Enlarged Media Display */}
      {enlargedIndex !== null && (
        <>
          <div className={styles.backdrop} onClick={handleBackdropClick} />
          {enlargedIndex <= 4 ? (
            <>
              {enlargedIndex <= 2 ? (
                <Image
                  src={
                    enlargedIndex === 0
                      ? '/engineDesertScene.png'
                      : enlargedIndex === 1
                      ? '/engineDesertScene2.png'
                      : '/engineDesertScene3.png'
                  }
                  alt="Zoomed Scene"
                  className={styles.enlarged}
                  onClick={() => setEnlargedIndex(null)}
                  layout="intrinsic"
                  width={800} // Adjust as needed
                  height={600} // Adjust as needed
                />
              ) : (
                <>
                  <video
                    src={enlargedIndex === 3 ? '/Demo GameEngine Earth.mp4' : '/demoGameEngineSpaceGame.mp4'}
                    ref={(el) => (videoRefs.current[enlargedIndex - 3] = el)}
                    className={styles.enlarged}
                    onClick={() => handleMediaClick(enlargedIndex, 'video')}
                    paused={!isPlaying}
                  />
                  {!isPlaying && (
                    <Image
                      src="/pause.png"
                      alt="Pause"
                      className={styles.pauseIcon}
                      onClick={() => handleMediaClick(enlargedIndex, 'video')}
                      layout="intrinsic"
                      width={100} // Example width
                      height={100} // Example height
                    />
                  )}
                </>
              )}
            </>
          ) : null}
        </>
      )}
    </div>
  );
};

export default PopupContentProject4;
