'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import styles from '../styles/PopupContentProject3.module.css'; // Assuming styles.css is in the same folder

const PopupContentProject3 = () => {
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
        const video = videoRefs.current[index];
        if (video.paused) {
          video.play();
          setIsPlaying(true);
        } else {
          video.pause();
          setIsPlaying(false);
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
    { src: '/tache1.png', top: -4, left: 90, size: 100, rotation: 45, width: 150, height: 150 },
    { src: '/tache5.png', top: 70, left: 3, size: 35, rotation: 120, width: 150, height: 150 },
    { src: '/tache4.png', top: 58, left: 80, size: 68, rotation: 88, width: 150, height: 150 }
  ];

  return (
    <div className="content-wrapper">
      <div className="tache-container">
        {documentHeight > 0 && tacheImages.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt={`Tache ${index + 1}`}
            className="tache-image"
            style={{
              top: `${image.top}%`,
              left: `${image.left}vw`,
              width: `${image.size}%`,
              transform: `rotate(${image.rotation}deg)`,
            }}
            width={image.width}
            height={image.height}
          />
        ))}
      </div>

      <h2>Unreal Engine projects</h2>

      <p className={styles.intro}>
        This portfolio showcases two projects developed using Unreal Engine 5, 
        created as part of my learning journey with the engine. The first project 
        is a simple brick breaker game, designed to get familiar with the basics 
        of Unreal Engine and its development environment. The second project is a 
        more ambitious effort, a simplified real-time strategy (RTS) game that includes 
        multiplayer features. In this game, two players can compete against each other, 
        managing resources, forming units, and engaging in strategic battles.
      </p>

      <hr className="horizontal-line" />

      <div className="green-rect">
        <div className="image-paragraph-wrapper image-right">
          <video
            src="/CasseBriqueDemoShort.mp4"
            ref={(el) => (videoRefs.current[0] = el)}
            onClick={() => handleMediaClick(0, 'video')}
          />
          <p>
            The brick breaker game was one of my initial steps into Unreal Engine 5, focusing on building 
            a straightforward but functional game. Players control a paddle to bounce a ball and 
            break bricks, which trigger a destruction effect when hit. This project was primarily 
            about learning how to implement physics and visual effects within the engine, with the 
            destruction system providing a satisfying visual payoff each time a brick is broken.
          </p>
        </div>
      </div>

      <hr className="horizontal-line" />

      <div className="image-paragraph-wrapper">
        <video
          src="/RtsMovement.mp4"
          ref={(el) => (videoRefs.current[1] = el)}
          onClick={() => handleMediaClick(1, 'video')}
        />
         <p>
          The second project is a simplified real-time strategy (RTS) game designed 
          for multiplayer gameplay. In this game, two players: one hosting and the other joining as a 
          client, compete against each other by managing resources, forming armies, and strategically 
          battling to destroy the opponent&rsquo;s base. You can see here the implementation of the selection 
          and movement system, where players can draw a rectangle over the battlefield to select 
          multiple units at once, enabling efficient control and precise maneuvers during gameplay.
        </p>
      </div>

      <hr className="horizontal-line" />

      <div className="image-paragraph-wrapper image-right">
        <video
          src="/RtsMeleeFight.mp4"
          ref={(el) => (videoRefs.current[2] = el)}
          onClick={() => handleMediaClick(2, 'video')}
        />
         <p>
          In this RTS project, melee combat can be initiated automatically when two units come within 
          close range of each other. The video shows how the units engage in combat based on proximity, 
          reflecting a straightforward implementation of AI behavior that makes fights feel more 
          dynamic and reactive.
        </p>
      </div>

      <hr className="horizontal-line" />

      <div className="image-paragraph-wrapper">
        <Image
          src="/fightPic.png"
          alt="Fight Scene"
          onClick={() => handleMediaClick(3, 'image')}
          width={600}
          height={400}
        />
        <p>
          Ranged units add variety to the combat, enabling players to engage enemies from a distance. 
          The image here shows a ranged unit in action, attacking an enemy unit. Additionally, 
          the game features a minimap, which gives players a real-time overview of unit positions 
          on the battlefield. This minimap was a crucial addition, helping players keep track of 
          their forces and plan their strategies effectively.
        </p>
      </div>

      <hr className="horizontal-line" />

      <div className="image-paragraph-wrapper image-right">
        <Image
          src="/RtsRessourceHarvest.png"
          alt="Resource Harvesting"
          onClick={() => handleMediaClick(4, 'image')}
          width={600}
          height={400}
        />
        <div className="green-rect">
        <p>
            Resource management is another key aspect of the RTS game. Players must gather resources 
            to support their military efforts. The final image illustrates how harvest 
            units bring resources back to the base, which can then be used to build new units or 
            upgrade existing ones. This system added a layer of strategy to the game, requiring 
            careful planning and resource allocation to succeed in battles.
          </p>
        </div>
      </div>

      {enlargedIndex !== null && (
        <>
          <div className="backdrop" onClick={handleBackdropClick} />
          {enlargedIndex <= 2 ? (
            <video
              src={
                enlargedIndex === 0
                  ? '/CasseBriqueDemoShort.mp4'
                  : enlargedIndex === 1
                  ? '/RtsMovement.mp4'
                  : '/RtsMeleeFight.mp4'
              }
              className="enlarged"
              onClick={() => handleMediaClick(enlargedIndex, 'video')}
            />
          ) : (
            <Image
              src={
                enlargedIndex === 3
                  ? '/fightPic.png'
                  : '/RtsRessourceHarvest.png'
              }
              alt="Enlarged Image"
              className="enlarged"
              width={800}
              height={600}
              onClick={() => handleMediaClick(enlargedIndex, 'image')}
            />
          )}
        </>
      )}
    </div>
  );
};

export default PopupContentProject3;
