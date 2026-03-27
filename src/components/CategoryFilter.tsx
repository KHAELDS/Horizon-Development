import { Category } from '../types';

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categories: Category[] = ['All', 'Scripts', 'V1 Files'];

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full border transition-all ${
            activeCategory === category
              ? 'bg-horizon-gold border-horizon-gold text-horizon-dark shadow-lg shadow-horizon-gold/20'
              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
