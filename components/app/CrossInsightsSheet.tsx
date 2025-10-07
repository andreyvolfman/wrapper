"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCrossInsights } from "@/lib/query/hooks";
import { useAppStore } from "@/lib/state/store";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";

interface CrossInsightsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentAppId: string;
}

export function CrossInsightsSheet({
  open,
  onOpenChange,
  currentAppId,
}: CrossInsightsSheetProps) {
  const { apps } = useAppStore();
  const [selectedAppId, setSelectedAppId] = useState<string>("");

  const { data: insight, isLoading } = useCrossInsights(
    currentAppId,
    selectedAppId || null
  );

  const otherApps = apps.filter((app) => app.id !== currentAppId);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Cross-App Insights</SheetTitle>
          <SheetDescription>
            Discover patterns and correlations between your apps
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* App Selection */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Compare with
            </label>
            <Select value={selectedAppId} onValueChange={setSelectedAppId}>
              <SelectTrigger>
                <SelectValue placeholder="Select an app..." />
              </SelectTrigger>
              <SelectContent>
                {otherApps.map((app) => (
                  <SelectItem key={app.id} value={app.id}>
                    <div className="flex items-center gap-2">
                      <span>{app.icon}</span>
                      <span>{app.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Insight Results */}
          {isLoading && (
            <div className="space-y-3">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          )}

          {insight && (
            <>
              <Card className="border-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">Key Insight</CardTitle>
                    <Badge variant="secondary">
                      {(insight.correlationScore * 100).toFixed(0)}% match
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    {insight.insightText}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Correlation Chart
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {insight.chartData.map((point, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">
                            {point.label}
                          </span>
                          <span className="font-semibold">{point.value}</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{
                              width: `${
                                (point.value /
                                  Math.max(
                                    ...insight.chartData.map((p) => p.value)
                                  )) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Suggestions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-primary">•</span>
                    <p>Use these insights to optimize your daily routine</p>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-primary">•</span>
                    <p>
                      Track patterns over the next 7 days for better accuracy
                    </p>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-primary">•</span>
                    <p>Combine data from more apps for deeper insights</p>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!selectedAppId && !isLoading && (
            <Card className="border-dashed">
              <CardContent className="pt-6 text-center py-12">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-sm text-muted-foreground">
                  Select an app above to generate cross-insights
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

