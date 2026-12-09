import type { FoodCategory, FoodCategoryKey } from '../types/food';

export const HERO_ILLUSTRATION_URL =
  '/src/assets/images/hero_foodie_illustration_1796820967250.jpg';

export const CATEGORY_IMAGE_MAP: Partial<Record<FoodCategoryKey, string>> = {
  indian: '/src/assets/images/cat_indian_food_1796820967526.jpg',
  chinese: '/src/assets/images/cat_chinese_food_1796820968432.jpg',
  italian: '/src/assets/images/cat_italian_food_1796820968397.jpg',
  desserts: '/src/assets/images/cat_desserts_1796820968863.jpg',
  healthy: '/src/assets/images/cat_healthy_food_1796820968862.jpg',
};

export const FOOD_CATEGORIES: FoodCategory[] = [
  {
    key: 'indian',
    title: 'Indian Food',
    subtitle: 'North & South Indian',
    dishes: 'Biryani · Butter Paneer · Crispy Dosa',
    imagePath: CATEGORY_IMAGE_MAP.indian,
    prompt:
      'Give me an authentic Indian recipe recommendation — both a comforting North Indian option and a South Indian favorite, with prep time and ingredients.',
  },
  {
    key: 'chinese',
    title: 'Chinese Food',
    subtitle: 'Wok & Steamed Classics',
    dishes: 'Dim Sum · Sesame Noodles · Stir-Fry',
    imagePath: CATEGORY_IMAGE_MAP.chinese,
    prompt:
      'Suggest a flavorful homemade Chinese dish I can cook tonight in under 30 minutes, with ingredients, steps, and wok tips.',
  },
  {
    key: 'italian',
    title: 'Italian Food',
    subtitle: 'Artisanal Comforts',
    dishes: 'Fresh Tagliatelle · Risotto · Focaccia',
    imagePath: CATEGORY_IMAGE_MAP.italian,
    prompt:
      'Share an easy, restaurant-style Italian pasta recipe with prep time, ingredients, and simple ingredient swaps.',
  },
  {
    key: 'desserts',
    title: 'Desserts',
    subtitle: 'Cakes, Creams & Sweets',
    dishes: 'Strawberry Shortcake · Macarons · Gelato',
    imagePath: CATEGORY_IMAGE_MAP.desserts,
    prompt:
      'Recommend a crowd-pleasing strawberry dessert or sweet treat I can make at home, including ingredients and step-by-step instructions.',
  },
  {
    key: 'healthy',
    title: 'Healthy Food',
    subtitle: 'Balanced & Nutritious',
    dishes: 'Quinoa Bowls · Roasted Veggies · Smoothies',
    imagePath: CATEGORY_IMAGE_MAP.healthy,
    prompt:
      'Give me a balanced, high-protein healthy nourish bowl recipe with prep time, fresh ingredients, and dressing alternatives.',
  },
  {
    key: 'street',
    title: 'Street Food',
    subtitle: 'Vibrant Bite Classics',
    dishes: 'Masala Chaat · Bao Buns · Street Tacos',
    prompt:
      'What are 3 irresistible street food recipes I can recreate easily at home? Give me a full recipe for your top pick!',
  },
];

export const QUICK_QUESTIONS: string[] = [
  'Suggest breakfast',
  'Easy dinner recipes',
  'Healthy food ideas',
  'Indian recipes',
  'How to make biryani?',
];

export interface CulinaryTopic {
  index: string;
  title: string;
  description: string;
  samplePrompt: string;
}

export const CULINARY_CAPABILITIES: CulinaryTopic[] = [
  {
    index: '01',
    title: 'Food Recipes',
    description: 'Clear ingredient lists, prep times, and numbered kitchen steps tailored to your skill level.',
    samplePrompt: 'Give me a beginner-friendly 25-minute creamy tomato pasta recipe.',
  },
  {
    index: '02',
    title: 'Food Suggestions',
    description: 'Personalized dish ideas based on your cravings, mood, weather, or what is in your fridge.',
    samplePrompt: 'It is raining outside and I want something cozy and warm. What should I eat?',
  },
  {
    index: '03',
    title: 'Healthy Food',
    description: 'Nutritious, balanced bowls, lean proteins, and smart swaps without sacrificing flavor.',
    samplePrompt: 'Suggest 3 balanced healthy lunches under 500 calories that actually taste great.',
  },
  {
    index: '04',
    title: 'Indian Cuisine',
    description: 'From crisp South Indian dosas and sambar to aromatic North Indian biryani and paneer.',
    samplePrompt: 'Explain the key differences between South Indian and North Indian cuisine with dish ideas.',
  },
  {
    index: '05',
    title: 'Food Ingredients',
    description: 'Understand spices, herbs, flours, oils, and clever pantry substitutions when you run short.',
    samplePrompt: 'What is garam masala, how do I use it, and what can I substitute if I am out?',
  },
  {
    index: '06',
    title: 'Cooking Tips',
    description: 'Practical chef techniques for fluffy rice, crispy crusts, seasoning balance, and knife prep.',
    samplePrompt: 'Share 5 game-changing cooking tips that make everyday home meals taste restaurant-quality.',
  },
  {
    index: '07',
    title: 'Breakfast, Lunch & Dinner',
    description: 'Quick 10-minute mornings, packable midday meals, and comforting weeknight dinners.',
    samplePrompt: 'Plan a simple, delicious full-day menu for breakfast, lunch, and dinner.',
  },
  {
    index: '08',
    title: 'Desserts & Sweets',
    description: 'Layer cakes, no-churn ice creams, traditional sweets, and 15-minute berry treats.',
    samplePrompt: 'How do I make a quick, creamy strawberry ice cream or mousse at home without a machine?',
  },
];
