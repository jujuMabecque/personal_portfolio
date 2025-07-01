'use client';

import React, { useEffect } from 'react';
import InfoCard from './InfoCard';
import AOS from 'aos';
import 'aos/dist/aos.css';
import styles from '../styles/CardRow.module.css'; // Importez le fichier CSS

const CardRow = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const cardsData = [
    {
      title: 'Skills developed:',
      hoverTitle: 'Software engineer',
      hoverImageSrc: '/lusisLogo.png',
      description: ['- Rigor', '- Sense of initiative', '- Research project specificities', '- Unreal Engine', '- Augmented reality environment'],
      textTitle: 'LUSIS | May 2025 - Now  ',
      textDescription:
        'C++ Software Engineer working on internal microservice-based banking systems. Developing high-performance C++ components within a modular, service-oriented architecture for core banking operations. Focused on low-latency processing, scalability, and deep troubleshooting of distributed systems in a highly technical environment.',
    },
    {
      title: 'Skills developed:',
      hoverTitle: 'Software engineer internship',
      hoverImageSrc: '/AltenLogo.png',
      description: ['- Rigor', '- Sense of initiative', '- Research project specificities', '- Unreal Engine', '- Augmented reality environment'],
      textTitle: 'ALTEN | 6 months | 2024',
      textDescription:
        'End of studies internship in the research laboratory of ALTEN. Working on the development of a research project in the field of 3D and augmented reality. Worked on a project using augmented reality, squeletal detection and powered by unreal engine 5. Developped a deeper vision of what a research project is and how to work on it.',
    },
    {
      title: 'Skills developed:',
      hoverTitle: 'Software engineer internship',
      hoverImageSrc: '/MODALIVE-HORIZONTAL-2021_RVB_VERSION-M.png',
      description: ['- Organization', '- Team work', '- Project management', '- JavaScript', '- Python'],
      textTitle: 'Moda live | 5 months | 2022-2023',
      textDescription:
        'Creation of augmented reality clothing testing software. Transferring the video stream to the different components of the software as well as the communication between them. Perseverance and teamwork in a professional environment, developing many new IT skills.',
    },
    {
      title: 'Skills developed:',
      hoverTitle: 'Active member: Efrei 3D ',
      hoverImageSrc: '/LogoEfrei.png',
      description: ['- Autonomy', '- Perseverance', '- Curiosity', '- Git', '- Unreal Engine'],
      textTitle: 'Efrei 3D association | 2 years | 2021-2022',
      textDescription:
        'Member of the Efrei 3D association, a student association specializing in 3D and video-games development. Discrovering the basis of Unreal Engine and working on several personal projects.',
    },
  ];

  return (
    <div className={styles.contentWrapper} data-aos="fade-up">
      <h1 className={styles.title}>Work Experience</h1>
      <div className={styles.rowContainer}>
        {cardsData.map((card, index) => (
          <div
            key={index}
            className={`${styles.cardTextWrapper} ${index % 2 === 0 ? '' : styles.cardTextWrapperReverse}`}
          >
            <InfoCard
              title={card.title}
              hoverTitle={card.hoverTitle}
              hoverImageSrc={card.hoverImageSrc}
              description={card.description}
            />
            <div className={`${styles.textContainer} ${index % 2 !== 0 ? styles.textContainerReverse : ''}`}>
              <h2 className={styles.textTitle}>{card.textTitle}</h2>
              <p className={styles.textDescription}>{card.textDescription}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardRow;
