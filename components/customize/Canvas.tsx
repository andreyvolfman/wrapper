"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableBlock } from "./SortableBlock";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LayoutBlock } from "@/lib/schemas/app";

interface CanvasProps {
  blocks: LayoutBlock[];
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;
  onDeleteBlock: (id: string) => void;
  onDuplicateBlock: (id: string) => void;
}

export function Canvas({
  blocks,
  selectedBlockId,
  onSelectBlock,
  onDeleteBlock,
  onDuplicateBlock,
}: CanvasProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: "canvas-dropzone",
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "border-2 border-dashed rounded-2xl p-6 min-h-[600px] transition-colors",
        isOver && "border-primary bg-primary/5"
      )}
    >
      {blocks.length === 0 ? (
        <div className="h-full flex items-center justify-center text-center">
          <div>
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold mb-2">Empty Canvas</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Drag components from the left palette to start building your app
            </p>
          </div>
        </div>
      ) : (
        <SortableContext
          items={blocks.map((b) => b.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {blocks.map((block) => (
              <SortableBlock
                key={block.id}
                block={block}
                isSelected={block.id === selectedBlockId}
                onSelect={onSelectBlock}
                onDelete={onDeleteBlock}
                onDuplicate={onDuplicateBlock}
              />
            ))}
          </div>
        </SortableContext>
      )}
    </div>
  );
}

