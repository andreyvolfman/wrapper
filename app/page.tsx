"use client";

import React, { useState, useEffect, Suspense } from "react";
import { TopChat } from "@/components/chat/TopChat";
import { AppCard } from "@/components/app/AppCard";
import { TemplateCard } from "@/components/home/TemplateCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/lib/state/store";
import { templates } from "@/lib/data/templates";
import { Moon, Sun, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "next/navigation";

function DevTools() {
  const searchParams = useSearchParams();
  const isDev = searchParams?.get("dev") === "1";
  const { toast } = useToast();
  const { addApp } = useAppStore();

  const seedDemoData = () => {
    addApp({
      name: "Daily Calorie Tracker",
      description: "Pre-seeded demo calorie counter",
      icon: "🍎",
      tags: ["Vision", "Demo"],
      llmChoice: "openai",
      branding: {},
      appType: "calorie-counter",
    });

    addApp({
      name: "English Study Buddy",
      description: "Pre-seeded AI tutor for English",
      icon: "📚",
      tags: ["Education", "Demo"],
      llmChoice: "anthropic",
      branding: {},
      appType: "ai-tutor",
    });

    toast({
      title: "Demo Data Loaded",
      description: "2 demo apps have been added to your collection.",
    });
  };

  if (!isDev) return null;

  return (
    <Button variant="outline" size="sm" onClick={seedDemoData}>
      <Plus className="h-4 w-4 mr-1" />
      Seed Data
    </Button>
  );
}

function HomePageContent() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  const { apps, addApp, deleteApp, brandName, brandLogoUrl, sessions } =
    useAppStore();

  const [llmChoice, setLlmChoice] = useState<
    "openai" | "anthropic" | "mistral" | "local"
  >("openai");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAppGenerated = (appType: "calorie-counter" | "ai-tutor") => {
    const template = templates.find((t) => t.appType === appType);
    if (!template) return;

    addApp({
      name: template.name,
      description: template.description,
      icon: template.icon,
      tags: template.tags,
      llmChoice,
      branding: {},
      appType: template.appType,
    });

    toast({
      title: "App Added",
      description: `${template.name} has been added to your collection.`,
    });
  };

  const handleTemplateClick = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (!template) return;

    addApp({
      name: template.name,
      description: template.description,
      icon: template.icon,
      tags: template.tags,
      llmChoice,
      branding: {},
      appType: template.appType,
    });

    toast({
      title: "App Created",
      description: `${template.name} has been created from template.`,
    });
  };

  const handleDeleteApp = (appId: string) => {
    deleteApp(appId);
    toast({
      title: "App Deleted",
      description: "The app has been removed from your collection.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {brandLogoUrl && (
              <img src={brandLogoUrl} alt="Logo" className="h-8 w-8 rounded" />
            )}
            <h1 className="text-xl font-bold">{brandName}</h1>
          </div>
          <div className="flex items-center gap-2">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
            )}
            <Suspense fallback={null}>
              <DevTools />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Top Chat Strip */}
      <TopChat
        onAppGenerated={handleAppGenerated}
        llmChoice={llmChoice}
        onLlmChoiceChange={setLlmChoice}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Saved Sessions */}
        {sessions.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-4">Saved Sessions</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {sessions.map((session) => (
                <Card
                  key={session.id}
                  className="flex-shrink-0 w-48 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <p className="font-medium text-sm truncate">
                      {session.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(session.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Generated Apps Grid */}
        <section>
          <h2 className="text-lg font-semibold mb-4">
            Your Apps {apps.length > 0 && `(${apps.length})`}
          </h2>
          {apps.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">No apps yet</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Use the chat above to describe an app, or click a template to
                get started.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {apps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  onDelete={() => handleDeleteApp(app.id)}
                />
              ))}
            </div>
          )}
        </section>

        <Separator />

        {/* Template Gallery */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Templates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onClick={() => handleTemplateClick(template.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function HomePage() {
  return <HomePageContent />;
}
