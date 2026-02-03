'use client';

import Image from 'next/image';
import Link from "next/link";

export default function RecipeCard({ 
  title = "Recette", 
  image,
  time = 45,
  description = "Une délicieuse recette à découvrir...",
  ingredients = []
}) {
  const imageSrc = image ? `/recipes_images/${image}` : null;

  return (
    <article className="relative w-[380px] h-[731px] bg-white rounded-[21px] shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <Link href={`/recette/${title}`}>
        {/* Image container */}
        <div className="relative w-[380px] h-[253px] overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="380px"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          
          {/* Time badge */}
          <div className="absolute w-[63px] h-[26px] top-[21px] left-[295px] bg-[var(--primary)] text-gray-900 rounded-[14px] pt-[5px] pr-[15px] pb-[5px] pl-[15px] text-xs font-bold flex items-center justify-center gap-[10px]">
            {time}min
          </div>
        </div>

        {/* Title */}
        <h3 className="absolute top-[285px] left-[25px] font-manrope text-[18px] font-bold text-gray-900">
          {title}
        </h3>

        {/* Content */}
        <div className="absolute w-[330px] h-[329px] top-[341px] left-[25px] flex flex-col gap-[32px]">
          {/* Recipe section */}
          <div className="relative w-[330px] h-[107px] flex flex-col gap-[10px]">
            <h4 className="w-[60px] h-[16px] font-manrope font-bold text-[12px] leading-[100%] tracking-[0.09em] uppercase text-gray-400">
              Recette
            </h4>
            <p className="w-[330px] h-[76px] mt-[11px] text-gray-600 font-manrope font-normal text-[14px] leading-[100%] tracking-normal line-clamp-4">
              {description}
            </p>
          </div>

          {/* Ingredients section */}
          <div className="w-[330px] h-[190px] flex flex-col gap-[10px]">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Ingrédients
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {ingredients.slice(0, 6).map((ingredient, index) => (
                <div key={index} className="flex flex-col">
                  <span className="text-sm text-gray-800 font-medium truncate font-manrope">
                    {ingredient.name}
                  </span>
                  <span className="text-xs text-gray-400 font-manrope">
                    {ingredient.quantity} {ingredient.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
