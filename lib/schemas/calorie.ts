import { z } from "zod";

export const calorieScanResultSchema = z.object({
  imageId: z.string(),
  foodName: z.string(),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fat: z.number(),
  confidence: z.number().min(0).max(1),
  timestamp: z.string(),
});

export type CalorieScanResult = z.infer<typeof calorieScanResultSchema>;


