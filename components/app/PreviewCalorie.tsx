"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Camera, TrendingUp, Utensils } from "lucide-react";
import { useCalorieScan } from "@/lib/query/hooks";
import { Skeleton } from "@/components/ui/skeleton";

export function PreviewCalorie() {
  const [scanDialogOpen, setScanDialogOpen] = useState(false);
  const [scannedImageId, setScannedImageId] = useState<string | null>(null);
  const { data: scanResult, isLoading } = useCalorieScan(scannedImageId);

  const handleScanMeal = () => {
    setScanDialogOpen(true);
  };

  const handleImageDrop = () => {
    // Simulate image drop
    const fakeImageId = `img-${Date.now()}`;
    setScannedImageId(fakeImageId);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Calorie Counter</h2>
        <p className="text-muted-foreground">
          Track your daily nutrition with AI
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={handleScanMeal}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Camera className="h-5 w-5 text-primary" />
              Scan Meal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Take a photo to analyze
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Utensils className="h-5 w-5 text-primary" />
              Daily Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">1,850 / 2,000 kcal</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Weekly Avg
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">1,920 kcal/day</p>
          </CardContent>
        </Card>
      </div>

      {/* Macros Today */}
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Macros</CardTitle>
          <CardDescription>Protein, Carbs, Fat breakdown</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Protein</span>
              <span className="text-sm font-semibold">72g / 100g</span>
            </div>
            <Progress value={72} />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Carbs</span>
              <span className="text-sm font-semibold">185g / 250g</span>
            </div>
            <Progress value={74} />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Fat</span>
              <span className="text-sm font-semibold">48g / 65g</span>
            </div>
            <Progress value={74} />
          </div>
        </CardContent>
      </Card>

      {/* Scan Result */}
      {scanResult && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle>Scan Result</CardTitle>
            <CardDescription>AI Vision Analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-semibold text-lg mb-2">{scanResult.foodName}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Calories:</span>{" "}
                <span className="font-semibold">
                  {scanResult.calories} kcal
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Protein:</span>{" "}
                <span className="font-semibold">{scanResult.protein}g</span>
              </div>
              <div>
                <span className="text-muted-foreground">Carbs:</span>{" "}
                <span className="font-semibold">{scanResult.carbs}g</span>
              </div>
              <div>
                <span className="text-muted-foreground">Fat:</span>{" "}
                <span className="font-semibold">{scanResult.fat}g</span>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Confidence:</span>{" "}
                <span className="font-semibold">
                  {(scanResult.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Scan Dialog */}
      <Dialog open={scanDialogOpen} onOpenChange={setScanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Meal</DialogTitle>
            <DialogDescription>
              Drop an image or simulate camera capture
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-32 w-full" />
                <p className="text-sm text-center">Analyzing image...</p>
              </div>
            ) : (
              <div
                className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-colors"
                onClick={handleImageDrop}
              >
                <Camera className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Click to simulate camera capture
                </p>
              </div>
            )}
            <Button onClick={() => setScanDialogOpen(false)} className="w-full">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

