"use client";

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send, Bot } from "lucide-react";
import { MockChatAdapter } from "@/lib/assistant/mockAdapter";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface TopChatProps {
  onAppGenerated: (appType: "calorie-counter" | "ai-tutor") => void;
  llmChoice?: "openai" | "anthropic" | "mistral" | "local";
  onLlmChoiceChange?: (
    choice: "openai" | "anthropic" | "mistral" | "local"
  ) => void;
}

export function TopChat({
  onAppGenerated,
  llmChoice = "openai",
  onLlmChoiceChange,
}: TopChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const adapterRef = useRef(new MockChatAdapter({ llmChoice, onAppGenerated }));

  // Update LLM choice in adapter
  React.useEffect(() => {
    adapterRef.current.setLLM(llmChoice);
  }, [llmChoice]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsStreaming(true);

    // Create assistant message placeholder
    const assistantId = `assistant-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "" },
    ]);

    // Stream response
    try {
      let fullResponse = "";
      for await (const chunk of adapterRef.current.streamResponse(
        userMessage.content
      )) {
        fullResponse += chunk;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId ? { ...msg, content: fullResponse } : msg
          )
        );
      }
    } catch (error) {
      console.error("Streaming error:", error);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        {messages.length === 0 ? (
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <div className="flex-1 flex gap-2 items-center">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </AvatarFallback>
              </Avatar>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Опишите приложение которое хотите создать... (RU/EN)"
                className="flex-1"
                disabled={isStreaming}
              />
              <Select
                value={llmChoice}
                onValueChange={(value) =>
                  onLlmChoiceChange?.(value as typeof llmChoice)
                }
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="anthropic">Anthropic</SelectItem>
                  <SelectItem value="mistral">Mistral</SelectItem>
                  <SelectItem value="local">Local</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="submit"
                size="icon"
                disabled={isStreaming || !input.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-2">
            <div className="flex gap-2 items-start max-h-32 overflow-y-auto">
              <div className="flex-1 space-y-2">
                {messages.slice(-2).map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-2 items-start text-sm",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {msg.role === "assistant" && (
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="bg-primary text-xs">
                          <Bot className="h-3 w-3 text-primary-foreground" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "px-3 py-1.5 rounded-lg max-w-[80%]",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Продолжить разговор..."
                className="flex-1"
                disabled={isStreaming}
              />
              <Select
                value={llmChoice}
                onValueChange={(value) =>
                  onLlmChoiceChange?.(value as typeof llmChoice)
                }
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="anthropic">Anthropic</SelectItem>
                  <SelectItem value="mistral">Mistral</SelectItem>
                  <SelectItem value="local">Local</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="submit"
                size="icon"
                disabled={isStreaming || !input.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
