import React from 'react';
import Head from 'next/head';
import HeroSection from '../components/HeroSection';
import FormulaireContact from '../components/FormulaireContact';

export default function Home() {
  return (
    <>
      <Head>
        <title>Fermently - Boissons Fermentées</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <HeroSection />
      <FormulaireContact />
      <style jsx global>{`
        body {
          margin: 0;
          font-family: 'Montserrat', Arial, sans-serif;
          background: #fffaf6;
          color: #5a5a5a;
        }
      `}</style>
    </>
  );
}