import { z } from "zod";

export const tutorFlashcardSchema = z.object({
  id: z.string(),
  front: z.string(),
  back: z.string(),
  topic: z.string(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  progress: z.number().min(0).max(100),
});

export type TutorFlashcard = z.infer<typeof tutorFlashcardSchema>;

export const tutorDiscussionSchema = z.object({
  id: z.string(),
  prompt: z.string(),
  response: z.string(),
  timestamp: z.string(),
});

export type TutorDiscussion = z.infer<typeof tutorDiscussionSchema>;


