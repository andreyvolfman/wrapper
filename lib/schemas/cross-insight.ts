import { z } from "zod";

export const crossInsightSchema = z.object({
  id: z.string(),
  appA: z.string(),
  appB: z.string(),
  insightText: z.string(),
  correlationScore: z.number().min(0).max(1),
  chartData: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    })
  ),
  timestamp: z.string(),
});

export type CrossInsight = z.infer<typeof crossInsightSchema>;


