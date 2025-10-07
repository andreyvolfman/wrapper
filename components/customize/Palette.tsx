"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDraggable } from "@dnd-kit/core";
import {
  LayoutGrid,
  BarChart3,
  Hash,
  List,
  FileText,
  MousePointer,
  PanelTop,
  User,
  Image as ImageIcon,
  FileCode,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";

const blockTypes = [
  { type: "card", label: "Card", icon: LayoutGrid },
  { type: "chart", label: "Chart", icon: BarChart3 },
  { type: "stat", label: "Stat", icon: Hash },
  { type: "list", label: "List", icon: List },
  { type: "form", label: "Form", icon: FileText },
  { type: "button", label: "Button", icon: MousePointer },
  { type: "tabs", label: "Tabs", icon: PanelTop },
  { type: "avatar", label: "Avatar", icon: User },
  { type: "image", label: "Image", icon: ImageIcon },
  { type: "markdown", label: "Markdown", icon: FileCode },
  { type: "chat", label: "Chat Panel", icon: MessageSquare },
];

function DraggableBlock({
  type,
  label,
  icon: Icon,
}: {
  type: string;
  label: string;
  icon: React.ElementType;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "flex items-center gap-2 p-3 border rounded-lg cursor-grab active:cursor-grabbing hover:bg-accent transition-colors",
        isDragging && "opacity-50"
      )}
    >
      <Icon className="h-4 w-4 text-primary" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export function Palette() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Components</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {blockTypes.map((block) => (
          <DraggableBlock key={block.type} {...block} />
        ))}
      </CardContent>
    </Card>
  );
}
