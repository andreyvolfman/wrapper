"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useTutorFlashcards } from "@/lib/query/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, MessageSquare, Tags } from "lucide-react";

export function PreviewTutor() {
  const { data: flashcards, isLoading } = useTutorFlashcards();
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  const toggleCard = (cardId: string) => {
    setFlippedCards((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) {
        next.delete(cardId);
      } else {
        next.add(cardId);
      }
      return next;
    });
  };

  const topics = [
    "Grammar Basics",
    "Business English",
    "Idioms",
    "Pronunciation",
    "Writing",
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">AI English Tutor</h2>
        <p className="text-muted-foreground">
          Master English with flashcards, discussions, and topics
        </p>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="flashcards" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="flashcards">
            <BookOpen className="h-4 w-4 mr-2" />
            Flashcards
          </TabsTrigger>
          <TabsTrigger value="discussions">
            <MessageSquare className="h-4 w-4 mr-2" />
            Discussions
          </TabsTrigger>
          <TabsTrigger value="topics">
            <Tags className="h-4 w-4 mr-2" />
            Topics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flashcards" className="space-y-4 mt-6">
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {flashcards?.map((card) => (
                <Card
                  key={card.id}
                  className="cursor-pointer hover:shadow-md transition-all"
                  onClick={() => toggleCard(card.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <Badge variant="outline">{card.topic}</Badge>
                      <Badge
                        variant={
                          card.difficulty === "beginner"
                            ? "secondary"
                            : card.difficulty === "intermediate"
                            ? "default"
                            : "destructive"
                        }
                      >
                        {card.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="min-h-24 flex items-center justify-center text-center">
                      <p className="font-medium">
                        {flippedCards.has(card.id) ? card.back : card.front}
                      </p>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{card.progress}%</span>
                      </div>
                      <Progress value={card.progress} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="discussions" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Start a Discussion</CardTitle>
              <CardDescription>
                Practice conversation with AI guidance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Discuss: &quot;The importance of learning languages&quot;
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Discuss: &quot;Technology in modern life&quot;
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Discuss: &quot;Travel experiences&quot;
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Discussions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                No discussions yet. Start one above!
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topics" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Browse by Topic</CardTitle>
              <CardDescription>Choose a category to study</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Words Learned</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">247</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Study Streak</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">12 days</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

