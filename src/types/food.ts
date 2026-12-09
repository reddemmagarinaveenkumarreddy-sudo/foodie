export type FoodCategoryKey =
  | 'indian'
  | 'chinese'
  | 'italian'
  | 'desserts'
  | 'healthy'
  | 'street';

export interface StructuredFoodReply {
  message: string;
  recipeTitle?: string;
  prepTime?: string;
  servings?: string;
  ingredients?: string[];
  steps?: string[];
  alternatives?: string[];
  followUpQuestion?: string;
  matchedCategory?: FoodCategoryKey | 'none';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  structured?: StructuredFoodReply;
  createdAt: number;
  error?: boolean;
}

export interface ChatSessionRecord {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
}

export interface FoodCategory {
  key: FoodCategoryKey;
  title: string;
  subtitle: string;
  dishes: string;
  imagePath?: string;
  prompt: string;
}
