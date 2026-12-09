interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onStartChatting: () => void;
}

export function Footer({ isDark, onToggleTheme, onStartChatting }: FooterProps) {
  return (
    <footer className="border-t border-[#F8BBD0]/70 dark:border-[#34202A] bg-white dark:bg-[#140F12] py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-[#1F171B] dark:text-[#FDF7F9]">
            FoodieBot <span aria-hidden="true">🍓</span>
          </p>
          <p className="mt-1 text-sm text-[#5E4A53] dark:text-[#C5AEBA]">
            Ask. Cook. Enjoy! — Your personal AI food assistant.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#5E4A53] dark:text-[#D5C2CA]">
          <a
            href="#categories"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors"
          >
            Categories
          </a>
          <a
            href="#chat"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors"
          >
            Chatbot
          </a>
          <a
            href="#guides"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors"
          >
            Culinary Guides
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors cursor-pointer"
          >
            {isDark ? 'Pink & White Theme' : 'Dark Theme'}
          </button>
          <button
            type="button"
            onClick={onStartChatting}
            className="font-semibold text-[#C2315E] dark:text-[#F48FB1] hover:underline underline-offset-4 cursor-pointer"
          >
            Start Chatting
          </button>
        </div>
      </div>
    </footer>
  );
}
