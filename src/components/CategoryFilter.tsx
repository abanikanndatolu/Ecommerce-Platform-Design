import { categories } from '../data/mockData';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm sticky top-24">
      <h3 className="mb-4 text-blue-900">Categories</h3>
      
      <div className="space-y-2">
        <button
          className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
            selectedCategory === null
              ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md'
              : 'hover:bg-blue-50 border border-blue-100'
          }`}
          onClick={() => onCategoryChange(null)}
        >
          All Products
        </button>
        
        {categories.map((category) => (
          <button
            key={category.name}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center justify-between ${
              selectedCategory === category.name
                ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md'
                : 'hover:bg-blue-50 border border-blue-100'
            }`}
            onClick={() => onCategoryChange(category.name)}
          >
            <span className="flex items-center gap-3">
              <span className="text-xl">{category.icon}</span>
              <span>{category.name}</span>
            </span>
            <span className={`text-sm ${selectedCategory === category.name ? 'text-white/80' : 'text-gray-500'}`}>
              ({category.count})
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}