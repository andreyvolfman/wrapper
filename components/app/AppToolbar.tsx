"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Settings, Sparkles, Link2 } from "lucide-react";
import { useRouter } from "next/navigation";
import type { App } from "@/lib/schemas/app";

interface AppToolbarProps {
  app: App;
  onLLMChange: (llm: App["llmChoice"]) => void;
  onOpenCustomize: () => void;
  onOpenCrossInsights: () => void;
  onLogoUpload: (url: string) => void;
}

export function AppToolbar({
  app,
  onLLMChange,
  onOpenCustomize,
  onOpenCrossInsights,
  onLogoUpload,
}: AppToolbarProps) {
  const router = useRouter();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      onLogoUpload(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{app.icon}</span>
            <div>
              <h1 className="font-semibold">{app.name}</h1>
              <p className="text-xs text-muted-foreground">{app.description}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="cursor-pointer">
            <Button variant="outline" size="sm" asChild>
              <span>
                Upload Logo
                <input
                  type="file"
                  accept="image/png,image/svg+xml"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </span>
            </Button>
          </label>
          <Select value={app.llmChoice} onValueChange={onLLMChange}>
            <SelectTrigger className="w-32">
              <div className="flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="openai">OpenAI</SelectItem>
              <SelectItem value="anthropic">Anthropic</SelectItem>
              <SelectItem value="mistral">Mistral</SelectItem>
              <SelectItem value="local">Local</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={onOpenCustomize}>
            <Settings className="h-4 w-4 mr-1" />
            Customize
          </Button>
          <Button variant="outline" size="sm" onClick={onOpenCrossInsights}>
            <Link2 className="h-4 w-4 mr-1" />
            Insights
          </Button>
        </div>
      </div>
    </div>
  );
}

