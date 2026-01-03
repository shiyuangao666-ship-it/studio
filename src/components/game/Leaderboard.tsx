"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy } from "lucide-react";

export interface HighScore {
  score: number;
  wpm: number;
  accuracy: number;
  date: string;
}

interface LeaderboardProps {
  scores: HighScore[];
}

export default function Leaderboard({ scores }: LeaderboardProps) {
  const sortedScores = [...scores].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <Card className="w-full max-w-2xl bg-black/30 border-primary shadow-[0_0_25px_hsl(var(--primary)/0.5)] backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center gap-4">
        <Trophy className="size-8 text-accent" />
        <CardTitle className="text-2xl text-glow" data-text="High Scores">High Scores</CardTitle>
      </CardHeader>
      <CardContent>
        {scores.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="border-primary/50 hover:bg-transparent">
                <TableHead className="text-accent/80">Rank</TableHead>
                <TableHead className="text-accent/80">Score</TableHead>
                <TableHead className="text-accent/80 text-center">WPM</TableHead>
                <TableHead className="text-accent/80 text-center">Accuracy</TableHead>
                <TableHead className="text-accent/80 text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedScores.map((score, index) => (
                <TableRow key={index} className="border-primary/30 hover:bg-primary/10">
                  <TableCell className="font-medium">#{index + 1}</TableCell>
                  <TableCell className="font-bold text-lg text-accent">{score.score}</TableCell>
                  <TableCell className="text-center">{score.wpm}</TableCell>
                  <TableCell className="text-center">{score.accuracy}%</TableCell>
                  <TableCell className="text-right text-muted-foreground text-xs">{score.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-center text-muted-foreground py-8">No high scores yet. Start typing to set a new record!</p>
        )}
      </CardContent>
    </Card>
  );
}
