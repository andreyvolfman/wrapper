import { z } from "zod";

export const layoutBlockSchema = z.object({
  id: z.string(),
  type: z.enum([
    "card",
    "chart",
    "stat",
    "list",
    "form",
    "button",
    "tabs",
    "avatar",
    "image",
    "markdown",
    "chat",
  ]),
  props: z.record(z.unknown()),
  order: z.number(),
});

export type LayoutBlock = z.infer<typeof layoutBlockSchema>;

export const appSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  icon: z.string(),
  tags: z.array(z.string()),
  llmChoice: z.enum(["openai", "anthropic", "mistral", "local"]),
  branding: z.object({
    logoUrl: z.string().optional(),
    primaryColor: z.string().optional(),
  }),
  layoutJSON: z.array(layoutBlockSchema).optional(),
  createdAt: z.string(),
  appType: z.enum(["calorie-counter", "ai-tutor", "custom"]),
});

export type App = z.infer<typeof appSchema>;

export const sessionSchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
  generatedAppIds: z.array(z.string()),
});

export type Session = z.infer<typeof sessionSchema>;


