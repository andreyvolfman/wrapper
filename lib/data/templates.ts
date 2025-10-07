export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
  appType: "calorie-counter" | "ai-tutor" | "custom";
}

export const templates: Template[] = [
  {
    id: "calorie-counter",
    name: "Calorie Counter",
    description: "Track meals with AI vision and monitor daily nutrition",
    icon: "🍎",
    tags: ["Vision", "Mobile-friendly", "Health"],
    appType: "calorie-counter",
  },
  {
    id: "ai-tutor",
    name: "AI English Tutor",
    description: "Learn English with flashcards, discussions, and topics",
    icon: "📚",
    tags: ["Education", "Chat", "Interactive"],
    appType: "ai-tutor",
  },
  {
    id: "habit-tracker",
    name: "Habit Tracker",
    description: "Build better habits with streaks and reminders",
    icon: "✅",
    tags: ["Productivity", "Mobile-friendly"],
    appType: "custom",
  },
  {
    id: "budget-buddy",
    name: "Budget Buddy",
    description: "Manage expenses and track spending patterns",
    icon: "💰",
    tags: ["Finance", "Analytics"],
    appType: "custom",
  },
  {
    id: "meal-planner",
    name: "Meal Planner",
    description: "Plan weekly meals and generate shopping lists",
    icon: "🍽️",
    tags: ["Health", "Planning"],
    appType: "custom",
  },
  {
    id: "topic-explorer",
    name: "Topic Explorer",
    description: "Deep dive into any subject with AI guidance",
    icon: "🔍",
    tags: ["Education", "Research", "Chat"],
    appType: "custom",
  },
  {
    id: "workout-coach",
    name: "Workout Coach",
    description: "Personalized fitness routines and progress tracking",
    icon: "💪",
    tags: ["Health", "Mobile-friendly"],
    appType: "custom",
  },
  {
    id: "mindfulness",
    name: "Mindfulness Journal",
    description: "Daily reflections and mood tracking",
    icon: "🧘",
    tags: ["Wellness", "Personal"],
    appType: "custom",
  },
];


