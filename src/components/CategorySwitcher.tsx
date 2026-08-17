import React from 'react';
import { Playlist } from '../types';
import { motion } from 'motion/react';

interface CategorySwitcherProps {
  categories: Playlist[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySwitcher: React.FC<CategorySwitcherProps> = ({
  categories,
  activeCategoryId,
  onSelectCategory,
}) => {
  return (
    <div className="w-full flex items-center justify-center">
      {/* Category Horizontal Pill Switcher */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1 px-1 max-w-full">
        {categories.map((category) => {
          const isActive = category.id === activeCategoryId;
          const displayName = category.name || (category as any).label;
          return (
            <button
              key={category.id}
              id={`category-pill-${category.id}`}
              onClick={() => onSelectCategory(category.id)}
              className={`relative flex-shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-sans tracking-wide transition-all duration-300 focus:outline-none ${
                isActive
                  ? 'text-[#f6f1e7]'
                  : 'text-[#9c9488] hover:text-[#e8dec8] bg-black/30 hover:bg-black/50 border border-white/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 rounded-full bg-[#c97a56] shadow-md shadow-[#c97a56]/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 font-medium">
                {displayName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
