import { useQuery } from "@tanstack/react-query";
import {
  generateFakeCalorieScan,
  generateFakeTutorFlashcards,
  generateFakeCrossInsight,
} from "@/lib/data/fakes";
import type { CalorieScanResult } from "@/lib/schemas/calorie";
import type { TutorFlashcard } from "@/lib/schemas/tutor";
import type { CrossInsight } from "@/lib/schemas/cross-insight";

// Fake latency helper
const fakeDelay = (ms: number = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export function useCalorieScan(imageId: string | null) {
  return useQuery<CalorieScanResult>({
    queryKey: ["calorie-scan", imageId],
    queryFn: async () => {
      await fakeDelay(600);
      if (!imageId) throw new Error("No image provided");
      return generateFakeCalorieScan(imageId);
    },
    enabled: !!imageId,
  });
}

export function useTutorFlashcards() {
  return useQuery<TutorFlashcard[]>({
    queryKey: ["tutor-flashcards"],
    queryFn: async () => {
      await fakeDelay(400);
      return generateFakeTutorFlashcards();
    },
  });
}

export function useCrossInsights(appA: string | null, appB: string | null) {
  return useQuery<CrossInsight>({
    queryKey: ["cross-insights", appA, appB],
    queryFn: async () => {
      await fakeDelay(800);
      if (!appA || !appB) throw new Error("Two apps required");
      return generateFakeCrossInsight(appA, appB);
    },
    enabled: !!appA && !!appB,
  });
}


