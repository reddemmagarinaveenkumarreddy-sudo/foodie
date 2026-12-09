import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Moon, Sun, Utensils } from 'lucide-react';
import { HERO_ILLUSTRATION_URL } from '../data/foodCatalog';

interface HeroSectionProps {
  onStartChatting: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HeroSection({ onStartChatting, isDark, onToggleTheme }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF7FA] via-white to-white dark:from-[#1B1217] dark:via-[#140F12] dark:to-[#140F12] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <p className="text-sm font-semibold tracking-wide text-[#C2315E] dark:text-[#F48FB1]">
                Ask. Cook. Enjoy!
              </p>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to Pink and White light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-2 rounded-xl border border-[#F8BBD0] dark:border-[#462937] bg-white dark:bg-[#22171D] px-3.5 py-2 text-xs font-medium text-[#4A3840] dark:text-[#F3DCE5] hover:border-[#E75480] dark:hover:border-[#F48FB1] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#F48FB1]" aria-hidden="true" />
                    <span>Pink &amp; White</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#E75480]" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1F171B] dark:text-[#FDF7F9] text-balance">
              What Are You Craving Today?
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5E4A53] dark:text-[#D5C2CA]">
              Your personal AI food assistant is here to help! Get step-by-step recipes, Indian and global meal ideas, smart ingredient swaps, and healthy everyday inspiration.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartChatting}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#E75480] to-[#C83765] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_-8px_rgba(231,84,128,0.55)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
              >
                <span>Start Chatting</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#categories"
                className="inline-flex items-center gap-1.5 py-2.5 px-2 text-sm font-semibold text-[#5E4A53] dark:text-[#E7CAD5] hover:text-[#E75480] dark:hover:text-[#F48FB1] underline decoration-[#F8BBD0] underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Browse Food Categories
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-[#F8BBD0]/60 dark:border-[#3A232E] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#6E5862] dark:text-[#C5AEBA]">
              <span>Recipes with prep times</span>
              <span aria-hidden="true">·</span>
              <span>Ingredient swaps</span>
              <span aria-hidden="true">·</span>
              <span>North &amp; South Indian</span>
              <span aria-hidden="true">·</span>
              <span>Healthy meal ideas</span>
            </div>
          </div>

          {/* Right Hero Illustration Column */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full rounded-3xl border border-[#F8BBD0]/80 dark:border-[#3D2531] bg-[#FFF8FA] dark:bg-[#22171D] p-3 shadow-[0_20px_50px_-24px_rgba(231,84,128,0.28)]">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] w-full overflow-hidden rounded-[18px]">
                {!imgFailed ? (
                  <img
                    src={HERO_ILLUSTRATION_URL}
                    alt="FoodieBot culinary spread with fresh strawberries, handmade pasta, steaming ramen, matcha croissant, and open recipe journal"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FCE4EC] to-[#F8BBD0]/50 dark:from-[#2B1B24] dark:to-[#3A202D] p-8 text-center">
                    <Utensils className="h-10 w-10 text-[#E75480] mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-[#1F171B] dark:text-[#FDF7F9]">
                      FoodieBot Kitchen Studio
                    </p>
                  </div>
                )}
              </div>

              {/* Subtle Animated Food Icons */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none select-none absolute -top-3 -left-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-[#2B1C24] border border-[#F8BBD0] dark:border-[#492A38] shadow-md text-xl"
              >
                🍓
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="pointer-events-none select-none absolute -bottom-3 -right-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-[#2B1C24] border border-[#F8BBD0] dark:border-[#492A38] shadow-md text-xl"
              >
                🍜
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
