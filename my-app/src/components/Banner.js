'use client';

import SearchBar from './SearchBar';


//font-family: 'Anton', sans-serif;
// font-weight: 400;
// font-style: normal;
// font-size: 44px;
// line-height: 1;
// letter-spacing: normal;
// text-align: center;

export default function Banner() {
  return (
    <header 
      className="relative w-full min-h-[667px] bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: "url('/f90e7bb5ff2950597c1f7f1fce40bd5b03a3d836.jpg')" }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Logo en haut à gauche */}
      <div className="absolute w-[207px] h-[25px] top-[51px] left-[69px] z-20">
        <span className="absolute w-[180px] h-[25px] text-white font-bold text-xl tracking-wide">LES PETITS PLATS</span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="absolute w-[22px] h-[21px] top-[4px] left-[185px] text-white" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      </div>
      
      {/* Contenu centré */}
      <div className="absolute z-10 flex flex-col items-center justify-center w-[890px] h-[132px] top-[245px] left-1/2 -translate-x-1/2">
        <h1 className="text-[44px] leading-[100%] tracking-normal text-yellow-400 text-center">
          DÉCOUVREZ NOS RECETTES
          <br />
          DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
        </h1>
      </div>
      
      {/* SearchBar positionnée séparément */}
      <div className="absolute z-10 top-[400px] left-1/2 -translate-x-1/2">
        <SearchBar />
      </div>
    </header>
  );
}
