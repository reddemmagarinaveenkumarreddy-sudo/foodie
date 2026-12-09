interface NavbarProps {
  onStartChatting: () => void;
}

export function Navbar({ onStartChatting }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F8BBD0]/60 dark:border-[#3A232E] bg-white/90 dark:bg-[#140F12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 h-16">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#1F171B] dark:text-[#FDF7F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] rounded-sm"
        >
          FoodieBot <span aria-hidden="true">🍓</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4A53] dark:text-[#D5C2CA]"
        >
          <a
            href="#top"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Home
          </a>
          <a
            href="#categories"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Categories
          </a>
          <a
            href="#chat"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Chatbot
          </a>
          <a
            href="#guides"
            className="hover:text-[#E75480] dark:hover:text-[#F48FB1] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Culinary Guides
          </a>
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onStartChatting}
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#E75480] to-[#C83765] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
          >
            Start Chatting
          </button>
        </div>
      </div>
    </header>
  );
}
