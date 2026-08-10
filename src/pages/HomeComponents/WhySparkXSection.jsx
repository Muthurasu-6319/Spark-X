import React from 'react';
import { Target, Lightning, Trophy, Flame } from '@phosphor-icons/react';

const WhySparkXSection = () => {
  const reasons = [
    { icon: <Target size={48} weight="duotone" />, title: 'PROFESSIONAL TRAINING', desc: 'Structured dance training for every level — online and offline.' },
    { icon: <Lightning size={48} weight="duotone" />, title: 'ALL AGE GROUPS', desc: 'Kids, Teens and Adults welcome (In-Studio & Online).' },
    { icon: <Trophy size={48} weight="duotone" />, title: 'PERFORMANCE FOCUSED', desc: 'Build confidence and stage presence.' },
    { icon: <Flame size={48} weight="duotone" />, title: 'PASSION DRIVEN', desc: 'Learn, express and grow through dance.' }
  ];

  return (
    <section className="why-section section-padding bg-light-gray">
      <div className="container">
        <h2 className="heading-secondary text-center mb-5">WHY SPARK X DANCE STUDIO?</h2>
        
        <div className="why-grid">
          {reasons.map((reason, idx) => (
            <div className="why-card" key={idx}>
              <div className="why-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySparkXSection;

