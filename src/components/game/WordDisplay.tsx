"use client";

import { cn } from "@/lib/utils";

interface WordDisplayProps {
  word: string;
  typed: string;
  isIncorrect: boolean;
}

export default function WordDisplay({ word, typed, isIncorrect }: WordDisplayProps) {
  return (
    <div className={cn("relative text-3xl md:text-4xl lg:text-5xl font-code tracking-widest p-4 break-all min-h-[6rem] flex items-center justify-center", isIncorrect && "glitch")} data-text={word}>
      <div>
        {word.split("").map((char, index) => {
          const typedChar = typed[index];
          const isCorrect = typedChar === char;
          const isTyped = index < typed.length;
          
          let charClass = "opacity-50";
          if (isTyped) {
            charClass = isCorrect ? "text-accent opacity-100" : "text-destructive opacity-100";
          }
          
          if (index === typed.length) {
              charClass += " border-b-4 border-primary animate-pulse";
          }

          return (
            <span key={index} className={cn("transition-colors duration-150", charClass)}>
              {char === ' ' ? <span>&nbsp;</span> : char}
            </span>
          );
        })}
      </div>
    </div>
  );
}
