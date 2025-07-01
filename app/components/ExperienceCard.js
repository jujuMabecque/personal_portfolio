'use client';

import { motion } from 'framer-motion';
import styles from '../styles/ExperienceCard.module.css';

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
  }),
};

const ExperienceCard = ({ experience, direction }) => {
  return (
    <motion.div
      key={experience.id}
      className={styles.card}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }} // plus rapide et smooth
    >
      <h3>{experience.company}</h3>
      <p>{experience.description}</p>
    </motion.div>
  );
};

export default ExperienceCard;
