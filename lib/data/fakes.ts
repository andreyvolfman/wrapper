import type { CalorieScanResult } from "@/lib/schemas/calorie";
import type { TutorFlashcard } from "@/lib/schemas/tutor";
import type { CrossInsight } from "@/lib/schemas/cross-insight";

export function generateFakeCalorieScan(imageId: string): CalorieScanResult {
  const foods = [
    { name: "Pasta Carbonara with Salad", calories: 540, protein: 18, carbs: 62, fat: 22 },
    { name: "Grilled Chicken Breast", calories: 280, protein: 53, carbs: 0, fat: 6 },
    { name: "Avocado Toast", calories: 320, protein: 12, carbs: 38, fat: 16 },
    { name: "Greek Yogurt Bowl", calories: 220, protein: 20, carbs: 28, fat: 4 },
    { name: "Salmon with Vegetables", calories: 450, protein: 42, carbs: 15, fat: 26 },
  ];

  const food = foods[Math.floor(Math.random() * foods.length)];

  return {
    imageId,
    foodName: food.name,
    calories: food.calories,
    protein: food.protein,
    carbs: food.carbs,
    fat: food.fat,
    confidence: 0.85 + Math.random() * 0.14,
    timestamp: new Date().toISOString(),
  };
}

export function generateFakeTutorFlashcards(): TutorFlashcard[] {
  return [
    {
      id: "fc-1",
      front: "What is 'perseverance'?",
      back: "Persistence in doing something despite difficulty or delay in achieving success",
      topic: "Vocabulary",
      difficulty: "intermediate",
      progress: 75,
    },
    {
      id: "fc-2",
      front: "Translate: 'I have been learning English for 3 years'",
      back: "Present Perfect Continuous tense showing duration",
      topic: "Grammar",
      difficulty: "intermediate",
      progress: 60,
    },
    {
      id: "fc-3",
      front: "What does 'break the ice' mean?",
      back: "To initiate conversation in a social setting to relieve tension",
      topic: "Idioms",
      difficulty: "beginner",
      progress: 90,
    },
    {
      id: "fc-4",
      front: "Use 'albeit' in a sentence",
      back: "The project was successful, albeit challenging",
      topic: "Advanced Vocabulary",
      difficulty: "advanced",
      progress: 30,
    },
  ];
}

export function generateFakeCrossInsight(
  appAId: string,
  appBId: string
): CrossInsight {
  const insights = [
    {
      text: "Your highest calorie days correlate with late-night English study sessions. Consider lighter evening snacks during study time.",
      score: 0.78,
      chart: [
        { label: "Mon", value: 65 },
        { label: "Tue", value: 45 },
        { label: "Wed", value: 80 },
        { label: "Thu", value: 55 },
        { label: "Fri", value: 90 },
      ],
    },
    {
      text: "Days with morning workouts show 40% better vocabulary retention scores. Exercise might enhance learning.",
      score: 0.82,
      chart: [
        { label: "Workout Days", value: 85 },
        { label: "Non-Workout", value: 60 },
      ],
    },
    {
      text: "Budget spending peaks align with days you skip meal prep. Calorie tracking could improve financial habits.",
      score: 0.71,
      chart: [
        { label: "Week 1", value: 120 },
        { label: "Week 2", value: 85 },
        { label: "Week 3", value: 110 },
        { label: "Week 4", value: 75 },
      ],
    },
  ];

  const insight = insights[Math.floor(Math.random() * insights.length)];

  return {
    id: `ci-${appAId}-${appBId}`,
    appA: appAId,
    appB: appBId,
    insightText: insight.text,
    correlationScore: insight.score,
    chartData: insight.chart,
    timestamp: new Date().toISOString(),
  };
}


