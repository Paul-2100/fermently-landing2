import React from 'react';

export default function HeroSection() {
  return (
    <section className="hero">
      <h1>Fermently</h1>
      <p>Découvrez l’univers des boissons fermentées, naturelles et artisanales.</p>
      <style jsx>{`
        .hero {
          background: linear-gradient(135deg, #fceabb 0%, #f8bfae 100%);
          padding: 80px 20px 40px 20px;
          text-align: center;
          border-radius: 0 0 32px 32px;
        }
        h1 {
          font-size: 3rem;
          color: #5a5a5a;
          margin-bottom: 16px;
          font-family: 'Montserrat', sans-serif;
        }
        p {
          color: #7d7d7d;
          font-size: 1.3rem;
          margin-bottom: 0;
        }
      `}</style>
    </section>
  );
}