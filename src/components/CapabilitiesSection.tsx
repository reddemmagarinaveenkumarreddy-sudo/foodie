import { ArrowRight } from 'lucide-react';
import { CULINARY_CAPABILITIES } from '../data/foodCatalog';

interface CapabilitiesSectionProps {
  onSelectTopic: (prompt: string) => void;
}

export function CapabilitiesSection({ onSelectTopic }: CapabilitiesSectionProps) {
  return (
    <section
      id="guides"
      className="py-14 sm:py-20 bg-[#FFF9FB] dark:bg-[#191216] border-t border-[#F8BBD0]/50 dark:border-[#34202A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#C2315E] dark:text-[#F48FB1]">
              Kitchen Superpowers
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F171B] dark:text-[#FDF7F9] text-balance">
              Everything FoodieBot Helps You Cook
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5E4A53] dark:text-[#CBB6C0]">
            Click any topic below to try a ready-made question in the chat studio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CULINARY_CAPABILITIES.map((topic) => (
            <button
              key={topic.index}
              type="button"
              onClick={() => onSelectTopic(topic.samplePrompt)}
              className="group flex flex-col justify-between text-left rounded-2xl border border-[#F8BBD0]/75 dark:border-[#3D2531] bg-white dark:bg-[#22171D] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E75480] dark:hover:border-[#F48FB1] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
            >
              <div>
                <p className="text-xs font-semibold tabular-nums text-[#C2315E] dark:text-[#F48FB1]">
                  {topic.index}.
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-[#1F171B] dark:text-[#FDF7F9]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E4A53] dark:text-[#D5C2CA]">
                  {topic.description}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2315E] dark:text-[#F48FB1] group-hover:underline underline-offset-4">
                <span>Try a prompt</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
