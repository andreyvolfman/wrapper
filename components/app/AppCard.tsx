"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import type { App } from "@/lib/schemas/app";
import { motion } from "framer-motion";

interface AppCardProps {
  app: App;
  onDelete?: () => void;
}

export function AppCard({ app, onDelete }: AppCardProps) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="cursor-pointer hover:shadow-lg transition-shadow relative group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="text-3xl">{app.icon}</div>
              <div>
                <CardTitle className="text-lg">{app.name}</CardTitle>
                <CardDescription className="text-xs">
                  {new Date(app.createdAt).toLocaleDateString()}
                </CardDescription>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => router.push(`/app/${app.id}`)}>
                  Open
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push(`/customize/${app.id}`)}
                >
                  Customize
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push(`/app/${app.id}?insights=true`)}
                >
                  Cross-Insights
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={onDelete}
                  className="text-destructive"
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent onClick={() => router.push(`/app/${app.id}`)}>
          <p className="text-sm text-muted-foreground mb-3">
            {app.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {app.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="bg-muted rounded-lg h-24 flex items-center justify-center text-4xl">
            {app.icon}
          </div>
          <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            <span>{app.llmChoice}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

