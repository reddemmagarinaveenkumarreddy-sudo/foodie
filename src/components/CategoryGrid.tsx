import { useState } from 'react';
import { ArrowUpRight, UtensilsCrossed } from 'lucide-react';
import { FOOD_CATEGORIES } from '../data/foodCatalog';
import type { FoodCategory } from '../types/food';
import { StreetFoodIllustration } from './StreetFoodIllustration';

interface CategoryGridProps {
  onSelectCategory: (prompt: string) => void;
}

function CategoryImage({ category }: { category: FoodCategory }) {
  const [failed, setFailed] = useState(false);

  if (category.key === 'street' || !category.imagePath || failed) {
    if (category.key === 'street') {
      return <StreetFoodIllustration />;
    }
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF1F5] to-[#F8BBD0]/50 dark:from-[#2B1B24] dark:to-[#3A202D] p-6 text-center">
        <UtensilsCrossed className="h-8 w-8 text-[#E75480] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-[#1F171B] dark:text-[#FDF7F9]">
          {category.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={category.imagePath}
      alt={`${category.title} — ${category.dishes}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section
      id="categories"
      className="py-14 sm:py-20 bg-[#FFF9FB] dark:bg-[#191216] border-y border-[#F8BBD0]/50 dark:border-[#34202A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#C2315E] dark:text-[#F48FB1]">
              Popular Food Categories
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F171B] dark:text-[#FDF7F9] text-balance">
              Pick a Craving to Explore
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5E4A53] dark:text-[#CBB6C0]">
            Select any cuisine below to start a tailored recipe conversation with FoodieBot.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {FOOD_CATEGORIES.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => onSelectCategory(category.prompt)}
              className="group flex flex-col text-left rounded-2xl border border-[#F8BBD0]/75 dark:border-[#3D2531] bg-white dark:bg-[#22171D] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E75480] dark:hover:border-[#F48FB1] hover:shadow-[0_14px_34px_-18px_rgba(231,84,128,0.35)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#FCE4EC]/40 dark:bg-[#2C1D25]">
                <CategoryImage category={category} />
              </div>

              <div className="pt-4 pb-1 px-1 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-medium text-[#7A616C] dark:text-[#C5AEBA]">
                    {category.subtitle}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#1F171B] dark:text-[#FDF7F9] group-hover:text-[#C2315E] dark:group-hover:text-[#F48FB1] transition-colors">
                      {category.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#E75480] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <p className="mt-2 text-xs sm:text-sm text-[#5E4A53] dark:text-[#D5C2CA]">
                  {category.dishes}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
