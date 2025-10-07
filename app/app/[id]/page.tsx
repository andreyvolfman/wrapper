"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/state/store";
import { AppToolbar } from "@/components/app/AppToolbar";
import { PreviewCalorie } from "@/components/app/PreviewCalorie";
import { PreviewTutor } from "@/components/app/PreviewTutor";
import { CrossInsightsSheet } from "@/components/app/CrossInsightsSheet";
import { Card, CardContent } from "@/components/ui/card";
import type { App } from "@/lib/schemas/app";

function AppDetailContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const appId = params?.id as string;

  const { apps, updateApp } = useAppStore();
  const app = apps.find((a) => a.id === appId);

  const [insightsOpen, setInsightsOpen] = useState(false);

  useEffect(() => {
    if (searchParams?.get("insights") === "true") {
      setInsightsOpen(true);
    }
  }, [searchParams]);

  if (!app) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold mb-2">App not found</h2>
            <p className="text-muted-foreground mb-4">
              The app you&apos;re looking for doesn&apos;t exist.
            </p>
            <button
              onClick={() => router.push("/")}
              className="text-primary hover:underline"
            >
              Go back home
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleLLMChange = (llmChoice: App["llmChoice"]) => {
    updateApp(appId, { llmChoice });
  };

  const handleLogoUpload = (logoUrl: string) => {
    updateApp(appId, {
      branding: { ...app.branding, logoUrl },
    });
  };

  const handleOpenCustomize = () => {
    router.push(`/customize/${appId}`);
  };

  const handleOpenCrossInsights = () => {
    setInsightsOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppToolbar
        app={app}
        onLLMChange={handleLLMChange}
        onOpenCustomize={handleOpenCustomize}
        onOpenCrossInsights={handleOpenCrossInsights}
        onLogoUpload={handleLogoUpload}
      />

      <div className="py-6">
        {app.appType === "calorie-counter" && <PreviewCalorie />}
        {app.appType === "ai-tutor" && <PreviewTutor />}
        {app.appType === "custom" && (
          <div className="max-w-4xl mx-auto p-6">
            <Card>
              <CardContent className="pt-6 text-center py-20">
                <div className="text-6xl mb-4">{app.icon}</div>
                <h2 className="text-2xl font-semibold mb-2">{app.name}</h2>
                <p className="text-muted-foreground mb-4">{app.description}</p>
                <p className="text-sm text-muted-foreground">
                  Click &quot;Customize&quot; to build this app&apos;s interface
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <CrossInsightsSheet
        open={insightsOpen}
        onOpenChange={setInsightsOpen}
        currentAppId={appId}
      />
    </div>
  );
}

export default function AppDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AppDetailContent />
    </Suspense>
  );
}
