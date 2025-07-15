import styles from '../styles/ExperienceCard.module.css';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ExperienceCard = ({ experience }) => {
  if (!experience) return null;

  return (
    <motion.div
      className={styles.card}
      key={experience.id}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <h2 className={styles.title}>{experience.company}</h2>
      <div className={styles.content}>
        <div className={styles.leftHalf}>
          <div className={styles.imageContainer}>
            <Image
              src={experience.image}
              alt={experience.company}
              layout="fill"
              objectFit="contain"
              className={styles.image}
              priority
            />
          </div>
        </div>
        <div className={styles.rightHalf}>
          <div className={styles.list}>
            {experience.qualities.map((quality, index) => (
              <div key={index} className={styles.listItem}>{quality}</div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.time}>{experience.time}</div>
      <p className={styles.description}>{experience.description}</p>
    </motion.div>
  );
};

export default ExperienceCard;
