'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/ExperienceBar.module.css';
import ExperienceCard from './ExperienceCard';

const experiences = [
  {
    id: 1,
    company: 'NATIXIS',
    time: 'July 2025 - Present',
    description:'C++ Software Engineer working on internal microservice-based banking systems. Developing high-performance C++ components within a modular, service-oriented architecture for core banking operations. Focused on low-latency processing, scalability, and deep troubleshooting of distributed systems in a highly technical environment.',
    image: '/natixisLogo.png',
    qualities: ['React proficiency', 'Clean UI', 'State management'],
  },
  {
    id: 2,
    company: 'ALTEN',
    time: '6 months | 2024',
    description: 'End of studies internship in the research laboratory of ALTEN. Working on the development of a research project in the field of 3D and augmented reality. Worked on a project using augmented reality, squeletal detection and powered by unreal engine 5. Developped a deeper vision of what a research project is and how to work on it.',
    image: '/AltenLogo.png',
    qualities: ['Rigor', 'Sense of initiative', 'Research project specificities', 'Unreal Engine', 'Augmented reality environment'],
  },
  {
    id: 3,
    company: 'Moda live',
    time: '5 months | 2022-2023',
    description:'Creation of augmented reality clothing testing software. Transferring the video stream to the different components of the software as well as the communication between them. Perseverance and teamwork in a professional environment, developing many new IT skills.',
    image: '/ModaliveLogo.png',
    qualities: ['API design', 'Fast delivery', 'Client communication'],
  },
  {
    id: 4,
    company: 'EFREI Paris',
    time: '2 years | 2021-2022',
    description: 'Member of the Efrei 3D association, a student association specializing in 3D and video-games development. Discrovering the basis of Unreal Engine and working on several personal projects.',
    image: '/LogoEfrei.png',
    qualities: ['Prompt engineering', 'Model fine-tuning', 'Rapid prototyping'],
  },
];


const ExperienceBar = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [lastHoveredId, setLastHoveredId] = useState(1);
  const prevIndexRef = useRef(experiences.findIndex(exp => exp.id === 1));

  useEffect(() => {
    if (hoveredId !== null) {
      setLastHoveredId(hoveredId);
    }
  }, [hoveredId]);

  const displayedId = hoveredId !== null ? hoveredId : lastHoveredId;
  const currentIndex = experiences.findIndex(exp => exp.id === displayedId);

  // ✅ Correct calculation
  const direction = currentIndex > prevIndexRef.current ? 1 : -1;

  useEffect(() => {
    prevIndexRef.current = currentIndex;
  }, [currentIndex]);

  const activeExperience = experiences[currentIndex] || experiences[0];

  return (
    <div className={styles.wrapper}>
      <AnimatePresence mode="wait">
        <ExperienceCard
          key={activeExperience.id}
          experience={activeExperience}
          direction={direction}
        />
      </AnimatePresence>

      <div className={styles.container}>
        <div className={styles.dock}>
          {experiences.map((exp) => {
            const isHovered = exp.id === hoveredId;
            const isNeighbor = hoveredId !== null && Math.abs(exp.id - hoveredId) === 1;

            return (
              <motion.div
                key={exp.id}
                className={styles.dockItem}
                onMouseEnter={() => setHoveredId(exp.id)}
                onMouseLeave={() => setHoveredId(null)}
                animate={{
                  scale: isHovered ? 1.35 : isNeighbor ? 1.12 : 1,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {exp.company}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExperienceBar;
