import React from 'react';
import { Link } from 'react-router-dom';

const PopularClassesSection = () => {
  const popularClasses = [
    { name: 'HIP HOP', desc: 'Urban energy. Powerful movement.', img: '/images/style-hiphop.png' },
    { name: 'FREESTYLE', desc: 'Express yourself through movement.', img: '/images/style-freestyle.png' },
    { name: 'WESTERN', desc: 'Modern western dance training.', img: '/images/style-western.png' },
    { name: 'FOLK', desc: 'Traditional roots with energetic choreography.', img: '/images/style-folk.png' }
  ];

  return (
    <section className="popular-classes-section section-padding bg-light-gray">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="heading-secondary">POPULAR CLASSES</h2>
          <p className="subheading">Find your rhythm. Choose your style.</p>
        </div>

        <div className="popular-classes-scroll">
          {popularClasses.map((cls, idx) => (
            <div className="popular-card" key={idx}>
              <div className="popular-img" style={{ backgroundImage: `url(${cls.img})` }}></div>
              <div className="popular-info">
                <h3>{cls.name}</h3>
                <p>{cls.desc}</p>
                <Link to="/classes" className="btn btn-outline-dark mt-3">
                  VIEW CLASS
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularClassesSection;
