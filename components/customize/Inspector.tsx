"use client";

import React, { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { LayoutBlock } from "@/lib/schemas/app";

interface InspectorProps {
  block: LayoutBlock | null;
  onUpdateProps: (blockId: string, props: Record<string, unknown>) => void;
}

const propsSchema = z.record(z.unknown());

export function Inspector({ block, onUpdateProps }: InspectorProps) {
  const { register, watch, setValue } = useForm({
    resolver: zodResolver(propsSchema),
    defaultValues: block?.props || {},
  });

  const formValues = watch();

  useEffect(() => {
    if (block) {
      Object.keys(block.props).forEach((key) => {
        setValue(key, block.props[key]);
      });
    }
  }, [block, setValue]);

  useEffect(() => {
    if (block) {
      const timeout = setTimeout(() => {
        onUpdateProps(block.id, formValues);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [formValues, block, onUpdateProps]);

  if (!block) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full text-center py-20">
          <div>
            <div className="text-4xl mb-3">⚙️</div>
            <p className="text-sm text-muted-foreground">
              Select a block to edit its properties
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base capitalize">
          {block.type} Properties
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Title */}
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            {...register("title")}
            placeholder="Enter title..."
          />
        </div>

        {/* Description */}
        <div>
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            {...register("description")}
            placeholder="Enter description..."
          />
        </div>

        {/* Color Hint */}
        {(block.type === "card" || block.type === "stat") && (
          <div>
            <Label htmlFor="colorHint">Color Hint</Label>
            <Select
              value={(formValues.colorHint as string) || "default"}
              onValueChange={(value) => setValue("colorHint", value)}
            >
              <SelectTrigger id="colorHint">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="primary">Primary</SelectItem>
                <SelectItem value="secondary">Secondary</SelectItem>
                <SelectItem value="accent">Accent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Dataset for Charts */}
        {block.type === "chart" && (
          <div>
            <Label htmlFor="dataset">Dataset Key</Label>
            <Input
              id="dataset"
              {...register("dataset")}
              placeholder="e.g., dailyStats"
            />
          </div>
        )}

        {/* List Items Count */}
        {block.type === "list" && (
          <div>
            <Label htmlFor="itemsCount">Items Count</Label>
            <Input
              id="itemsCount"
              type="number"
              {...register("itemsCount")}
              placeholder="5"
            />
          </div>
        )}

        {/* Button Variant */}
        {block.type === "button" && (
          <div>
            <Label htmlFor="variant">Variant</Label>
            <Select
              value={(formValues.variant as string) || "default"}
              onValueChange={(value) => setValue("variant", value)}
            >
              <SelectTrigger id="variant">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="outline">Outline</SelectItem>
                <SelectItem value="ghost">Ghost</SelectItem>
                <SelectItem value="destructive">Destructive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="pt-4 border-t text-xs text-muted-foreground">
          <p>Block ID: {block.id}</p>
          <p>Order: {block.order}</p>
        </div>
      </CardContent>
    </Card>
  );
}

