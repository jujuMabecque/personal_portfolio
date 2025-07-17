'use client';


import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import styles from '../styles/ExperienceBar.module.css';
import ExperienceCard from './ExperienceCard';

const experiences = [
  {
    id: 1,
    company: 'NATIXIS',
    time: 'July 2025 - Present',
    description:'C++ Software Engineer working on regulatory trading systems for financial markets. Developing high-performance C++ components for pre-trade risk checks and regulatory compliance in a low-latency environment. Focused on scalability and deep troubleshooting across trading workflows, delivering robust solutions in a fast-paced, technical environment.',
    image: '/natixisLogo.png',
    qualities: ['C++', 'SQL','XML', 'Agile methodology','Problem-solving'],
  },
  {
    id: 2,
    company: 'ALTEN',
    time: '6 months | 2024',
    description: 'End of studies internship in the research laboratory of ALTEN. Working on the development of a research project in the field of 3D and augmented reality. Worked on a project using augmented reality, squeletal detection and powered by unreal engine 5. Developped a deeper vision of what a research project is and how to work on it.',
    image: '/AltenLogo.png',
    qualities: [ 'Unreal Engine', 'Android Studio','Rigor', 'Sense of initiative'],
  },
  {
    id: 3,
    company: 'Moda live',
    time: '5 months | 2022-2023',
    description:'Creation of augmented reality clothing testing software. Transferring the video stream to the different components of the software as well as the communication between them. Perseverance and teamwork in a professional environment, developing many new IT skills.',
    image: '/ModaliveLogo.png',
    qualities: ['JavaScript', 'Python','Organization', 'Team work'],
  },
  {
    id: 4,
    company: 'EFREI Paris',
    time: '2 years | 2021-2022',
    description: 'Member of the Efrei 3D association, a student association specializing in 3D and video-games development. Discrovering the basis of Unreal Engine and working on several personal projects.',
    image: '/LogoEfrei.png',
    qualities: ['Unreal Engine','Autonomy', 'Perseverance', 'Curiosity'],
  },
];


const ExperienceBar = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [lastHoveredId, setLastHoveredId] = useState(1);
  const prevIndexRef = useRef(experiences.findIndex((exp) => exp.id === 1));

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
    });
  }, []);

  useEffect(() => {
    if (hoveredId !== null) {
      setLastHoveredId(hoveredId);
    }
  }, [hoveredId]);

  const displayedId = hoveredId !== null ? hoveredId : lastHoveredId;
  const currentIndex = experiences.findIndex((exp) => exp.id === displayedId);
  const direction = currentIndex > prevIndexRef.current ? 1 : -1;

  useEffect(() => {
    prevIndexRef.current = currentIndex;
  }, [currentIndex]);

  const activeExperience = experiences[currentIndex] || experiences[0];

  return (
    <div
      data-aos="fade-up"
      style={{
        position: 'relative',
        width: '70%',
        height: '70vh',
        margin: '6rem auto',
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      {/* Background Layer */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgb(39, 89, 45)',
          border: '2px solid rgb(39, 89, 45)',
          borderRadius: '20px',
          zIndex: 0,
        }}
      />

      {/* ExperienceCard displayed in the top space */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', padding: '1rem', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          <ExperienceCard
            key={activeExperience.id}
            experience={activeExperience}
            direction={direction}
          />
        </AnimatePresence>
      </div>

      {/* Dock bar at the bottom */}
      <div className={styles.container} style={{ position: 'relative', zIndex: 1 }}>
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