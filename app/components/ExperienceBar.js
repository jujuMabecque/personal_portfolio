'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/ExperienceBar.module.css';
import ExperienceCard from './ExperienceCard';

const experiences = [
  { id: 1, company: 'Company A', description: 'Frontend developer working on React and Next.js projects.' },
  { id: 2, company: 'Company B', description: 'System engineer handling CI/CD and infrastructure automation.' },
  { id: 3, company: 'Company C', description: 'Fullstack freelance missions in SaaS projects.' },
  { id: 4, company: 'Company D', description: 'AI Engineer prototyping LLM workflows for clients.' },
];

const ExperienceBar = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [lastHoveredId, setLastHoveredId] = useState(1);
  const [prevIndex, setPrevIndex] = useState(experiences.findIndex(exp => exp.id === 1));

  useEffect(() => {
    if (hoveredId !== null) {
      setLastHoveredId(hoveredId);
    }
  }, [hoveredId]);

  const displayedId = hoveredId !== null ? hoveredId : lastHoveredId;

  const currentIndex = experiences.findIndex(exp => exp.id === displayedId);
  
  // Calcul direction : +1 si on va vers un index plus grand, -1 sinon
  const direction = currentIndex > prevIndex ? 1 : -1;

  useEffect(() => {
    setPrevIndex(currentIndex);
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
                  scale: isHovered ? 1.15 : isNeighbor ? 1.05 : 1,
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
