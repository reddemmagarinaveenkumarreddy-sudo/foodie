import { useState } from 'react';
import { Check, Clock, MessageCircleQuestion, RefreshCw, Users } from 'lucide-react';
import { CATEGORY_IMAGE_MAP } from '../data/foodCatalog';
import type { ChatMessage, FoodCategoryKey } from '../types/food';
import { StreetFoodIllustration } from './StreetFoodIllustration';

interface ChatBubbleProps {
  message: ChatMessage;
  onFollowUpClick: (question: string) => void;
  onRetry?: () => void;
}

function MatchedFoodMedia({ category }: { category: FoodCategoryKey }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (category === 'street') {
    return (
      <div className="mt-3 overflow-hidden rounded-xl border border-[#F8BBD0]/60 dark:border-[#3D2531] aspect-[16/9] max-w-sm">
        <StreetFoodIllustration />
      </div>
    );
  }

  const src = CATEGORY_IMAGE_MAP[category];
  if (!src || imgFailed) {
    return null;
  }

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-[#F8BBD0]/60 dark:border-[#3D2531] aspect-[16/9] max-w-sm">
      <img
        src={src}
        alt={`${category} dish inspiration`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function ChatBubble({ message, onFollowUpClick, onRetry }: ChatBubbleProps) {
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const isUser = message.role === 'user';

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] sm:max-w-[72%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#E75480] to-[#C83765] px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-white shadow-sm">
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
      </div>
    );
  }

  const s = message.structured;
  const hasIngredients = Boolean(s?.ingredients && s.ingredients.length > 0);
  const hasSteps = Boolean(s?.steps && s.steps.length > 0);
  const hasAlternatives = Boolean(s?.alternatives && s.alternatives.length > 0);
  const hasMedia = Boolean(
    s?.matchedCategory && s.matchedCategory !== 'none' && (s.recipeTitle || hasIngredients),
  );

  return (
    <div className="flex items-start gap-3">
      {/* Bot profile icon with food emoji */}
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-[#2B1C24] border border-[#F8BBD0] dark:border-[#492A38] shadow-xs text-lg select-none"
        aria-hidden="true"
      >
        🍓
      </div>

      <div
        className={`max-w-[88%] sm:max-w-[80%] rounded-2xl rounded-tl-sm px-4 sm:px-5 py-3.5 sm:py-4 text-sm sm:text-[15px] leading-relaxed shadow-xs ${
          message.error
            ? 'bg-[#FFF5F7] dark:bg-[#2D171E] border border-[#E75480]/60 text-[#9B1B42] dark:text-[#FFB3C6]'
            : 'bg-white dark:bg-[#241A21] border border-[#F8BBD0]/75 dark:border-[#3D2531] text-[#1F171B] dark:text-[#F8EDF2]'
        }`}
      >
        {/* Main conversational text */}
        <p className="whitespace-pre-wrap">{s?.message ?? message.text}</p>

        {/* Retry button on error */}
        {message.error && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E75480] to-[#C83765] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-105 transition-all cursor-pointer min-h-[36px]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Try again</span>
          </button>
        )}

        {/* Recipe title & unboxed metadata */}
        {(s?.recipeTitle || s?.prepTime || s?.servings) && (
          <div className="mt-4 pt-3.5 border-t border-[#F8BBD0]/60 dark:border-[#3D2531]">
            {s.recipeTitle && (
              <h4 className="font-display text-base sm:text-lg font-bold text-[#1F171B] dark:text-[#FDF7F9]">
                {s.recipeTitle}
              </h4>
            )}
            {(s.prepTime || s.servings) && (
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#6E5862] dark:text-[#C5AEBA] tabular-nums">
                {s.prepTime && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#E75480]" aria-hidden="true" />
                    <span>{s.prepTime}</span>
                  </span>
                )}
                {s.prepTime && s.servings && <span aria-hidden="true">·</span>}
                {s.servings && (
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#E75480]" aria-hidden="true" />
                    <span>{s.servings}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Matched dish photography */}
        {hasMedia && s?.matchedCategory && s.matchedCategory !== 'none' && (
          <MatchedFoodMedia category={s.matchedCategory} />
        )}

        {/* Ingredients checklist */}
        {hasIngredients && s?.ingredients && (
          <div className="mt-4 pt-3.5 border-t border-[#F8BBD0]/50 dark:border-[#3A232E]">
            <p className="text-xs font-semibold tracking-wide text-[#C2315E] dark:text-[#F48FB1] mb-2">
              Ingredients
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {s.ingredients.map((item, idx) => {
                const checked = Boolean(checkedIngredients[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(idx)}
                      className={`flex w-full items-start gap-2 rounded-lg px-2 py-1 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                        checked
                          ? 'text-[#8B727D] dark:text-[#8E7580] line-through'
                          : 'text-[#3A2B32] dark:text-[#E9D7DF] hover:bg-[#FFF5F8] dark:hover:bg-[#2E1E27]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'bg-[#E75480] border-[#E75480] text-white'
                            : 'border-[#F48FB1] dark:border-[#5D3849] bg-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <span>{item}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Numbered cooking steps */}
        {hasSteps && s?.steps && (
          <div className="mt-4 pt-3.5 border-t border-[#F8BBD0]/50 dark:border-[#3A232E]">
            <p className="text-xs font-semibold tracking-wide text-[#C2315E] dark:text-[#F48FB1] mb-2.5">
              Cooking Steps
            </p>
            <ol className="space-y-2.5">
              {s.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#2F2228] dark:text-[#EFE0E7]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCE4EC] dark:bg-[#3A202D] text-[11px] font-bold text-[#C2315E] dark:text-[#F48FB1] tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Ingredient alternatives */}
        {hasAlternatives && s?.alternatives && (
          <div className="mt-4 pt-3.5 border-t border-[#F8BBD0]/50 dark:border-[#3A232E]">
            <p className="text-xs font-semibold tracking-wide text-[#C2315E] dark:text-[#F48FB1] mb-1.5">
              Smart Ingredient Swaps
            </p>
            <ul className="space-y-1 text-xs sm:text-sm text-[#5E4A53] dark:text-[#D5C2CA]">
              {s.alternatives.map((alt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#E75480]">
                    •
                  </span>
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Follow-up prompt button */}
        {s?.followUpQuestion && (
          <div className="mt-4 pt-3 border-t border-[#F8BBD0]/50 dark:border-[#3A232E]">
            <button
              type="button"
              onClick={() => onFollowUpClick(s.followUpQuestion!)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#F8BBD0] dark:border-[#492A38] bg-[#FFF8FA] dark:bg-[#2B1C24] px-3 py-2 text-left text-xs sm:text-sm font-medium text-[#B92D58] dark:text-[#F8BBD0] hover:border-[#E75480] hover:bg-[#FCE4EC]/50 dark:hover:bg-[#37222D] transition-colors cursor-pointer"
            >
              <MessageCircleQuestion className="h-4 w-4 shrink-0 text-[#E75480]" aria-hidden="true" />
              <span>{s.followUpQuestion}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
