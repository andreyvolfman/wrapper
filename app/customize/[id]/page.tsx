"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  closestCenter,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useAppStore } from "@/lib/state/store";
import { Palette } from "@/components/customize/Palette";
import { Canvas } from "@/components/customize/Canvas";
import { Inspector } from "@/components/customize/Inspector";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { LayoutBlock } from "@/lib/schemas/app";

export default function CustomizePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const appId = params?.id as string;

  const { apps, updateApp, saveLayout } = useAppStore();
  const app = apps.find((a) => a.id === appId);

  const [blocks, setBlocks] = useState<LayoutBlock[]>(app?.layoutJSON || []);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  if (!app) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>App not found</p>
      </div>
    );
  }

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId) || null;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Dragging from palette
    if (active.id.toString().startsWith("palette-")) {
      const blockType = active.data.current?.type;
      if (blockType) {
        const newBlock: LayoutBlock = {
          id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          type: blockType as LayoutBlock["type"],
          props: {
            title: `New ${blockType}`,
            description: "",
          },
          order: blocks.length,
        };
        setBlocks([...blocks, newBlock]);
        toast({
          title: "Block Added",
          description: `${blockType} block added to canvas`,
        });
      }
      return;
    }

    // Reordering blocks
    if (active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const reordered = arrayMove(items, oldIndex, newIndex);
        return reordered.map((item, idx) => ({ ...item, order: idx }));
      });
    }
  };

  const handleDeleteBlock = (blockId: string) => {
    setBlocks(blocks.filter((b) => b.id !== blockId));
    if (selectedBlockId === blockId) {
      setSelectedBlockId(null);
    }
    toast({
      title: "Block Deleted",
      description: "Block removed from canvas",
    });
  };

  const handleDuplicateBlock = (blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (!block) return;

    const newBlock: LayoutBlock = {
      ...block,
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      order: blocks.length,
    };
    setBlocks([...blocks, newBlock]);
    toast({
      title: "Block Duplicated",
      description: "Block copied successfully",
    });
  };

  const handleUpdateProps = (
    blockId: string,
    props: Record<string, unknown>
  ) => {
    setBlocks(
      blocks.map((b) =>
        b.id === blockId ? { ...b, props: { ...b.props, ...props } } : b
      )
    );
  };

  const handleSave = () => {
    saveLayout(appId, blocks);
    toast({
      title: "Layout Saved",
      description: "Your changes have been saved",
    });
  };

  const handleExportJSON = () => {
    const json = JSON.stringify(blocks, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${app.name}-layout.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Layout Exported",
      description: "JSON file downloaded",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push(`/app/${appId}`)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-semibold">Customize {app.name}</h1>
              <p className="text-xs text-muted-foreground">
                Drag and drop to build your interface
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportJSON}>
              <Download className="h-4 w-4 mr-1" />
              Export JSON
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Save className="h-4 w-4 mr-1" />
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Palette */}
            <div className="col-span-3">
              <Palette />
            </div>

            {/* Center Canvas */}
            <div className="col-span-6">
              <Canvas
                blocks={blocks}
                selectedBlockId={selectedBlockId}
                onSelectBlock={setSelectedBlockId}
                onDeleteBlock={handleDeleteBlock}
                onDuplicateBlock={handleDuplicateBlock}
              />
            </div>

            {/* Right Inspector */}
            <div className="col-span-3">
              <Inspector
                block={selectedBlock}
                onUpdateProps={handleUpdateProps}
              />
            </div>
          </div>
        </div>
      </DndContext>
    </div>
  );
}

