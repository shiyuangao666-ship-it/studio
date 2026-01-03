"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";
import { getNewWord } from '@/app/actions';

import WordDisplay from './WordDisplay';
import StatsDisplay from './StatsDisplay';
import Leaderboard, { type HighScore } from './Leaderboard';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

type GameState = 'idle' | 'playing' | 'loading' | 'finished';

const LEVEL_UP_THRESHOLD = 5; // words to type to level up

export default function NeonTypeGame() {
    const [gameState, setGameState] = useState<GameState>('idle');
    const [currentWord, setCurrentWord] = useState<string>('');
    const [typedWord, setTypedWord] = useState<string>('');
    
    const [level, setLevel] = useState<number>(1);
    const [score, setScore] = useState<number>(0);
    const [wpm, setWpm] = useState<number>(0);
    const [accuracy, setAccuracy] = useState<number>(100);

    const [highScores, setHighScores] = useState<HighScore[]>([]);
    
    const sessionWordsTyped = useRef(0);
    const sessionCorrectChars = useRef(0);
    const sessionTotalChars = useRef(0);
    const sessionStartTime = useRef<number | null>(null);

    const inputRef = useRef<HTMLInputElement | null>(null);

    const { toast } = useToast();

    useEffect(() => {
        try {
            const storedScores = localStorage.getItem('neonTypeHighScores');
            if (storedScores) {
                setHighScores(JSON.parse(storedScores));
            }
        } catch (error) {
            console.error("Could not load high scores from localStorage", error);
        }
    }, []);

    const fetchWord = useCallback(async () => {
        setGameState('loading');
        setTypedWord('');
        try {
            const word = await getNewWord(level);
            setCurrentWord(word);
            setGameState('playing');
            inputRef.current?.focus();
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Error fetching word",
                description: "Reverting to a fallback word.",
            });
            const fallbackWords = ['neomancer', 'data-heist', 'chroma', 'neuro-link', 'synth-soul'];
            setCurrentWord(fallbackWords[Math.floor(Math.random() * fallbackWords.length)]);
            setGameState('playing');
        }
    }, [level, toast]);
    
    const startGame = () => {
        setLevel(1);
        setScore(0);
        setWpm(0);
        setAccuracy(100);
        sessionWordsTyped.current = 0;
        sessionCorrectChars.current = 0;
        sessionTotalChars.current = 0;
        sessionStartTime.current = Date.now();
        fetchWord();
    };

    const finishGame = () => {
        setGameState('finished');
        const newHighScore: HighScore = {
            score,
            wpm,
            accuracy,
            date: new Date().toLocaleDateString()
        };
        const updatedScores = [...highScores, newHighScore].sort((a,b) => b.score - a.score).slice(0, 5);
        setHighScores(updatedScores);
        try {
            localStorage.setItem('neonTypeHighScores', JSON.stringify(updatedScores));
        } catch (error) {
            console.error("Could not save high scores to localStorage", error);
        }
    };

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (gameState !== 'playing' || !currentWord) return;

        if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            return;
        }

        if (e.key === 'Backspace') {
            e.preventDefault();
            setTypedWord(prev => prev.slice(0, -1));
            return;
        }

        if (e.key.length === 1 && typedWord.length < currentWord.length) {
            e.preventDefault();
            setTypedWord(prev => prev + e.key);
        }
    }, [gameState, typedWord.length, currentWord]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);
    
    useEffect(() => {
        if (gameState !== 'playing' || !sessionStartTime.current) return;

        const elapsed = (Date.now() - sessionStartTime.current) / 1000 / 60; // in minutes
        if (elapsed > 0) {
            const totalCharsTyped = sessionTotalChars.current + typedWord.length;
            const wordsEquivalent = totalCharsTyped / 5;
            setWpm(Math.round(wordsEquivalent / elapsed));
        }
        
        if (typedWord.length > 0 && typedWord.length === currentWord.length) {
            let correctInWord = 0;
            for (let i = 0; i < currentWord.length; i++) {
                if(typedWord[i] === currentWord[i]) correctInWord++;
            }

            sessionCorrectChars.current += correctInWord;
            sessionTotalChars.current += currentWord.length;
            sessionWordsTyped.current += 1;
            
            setScore(prev => prev + Math.floor(correctInWord * (1 + level / 10)));
            setAccuracy(Math.round((sessionCorrectChars.current / sessionTotalChars.current) * 100));

            if (sessionWordsTyped.current % LEVEL_UP_THRESHOLD === 0) {
                const newLevel = level + 1;
                setLevel(newLevel);
                toast({
                    title: "LEVEL UP!",
                    description: `You've reached Level ${newLevel}. The challenges intensify.`,
                    className: 'bg-primary text-primary-foreground border-accent'
                });
            }

            const timeoutId = setTimeout(() => fetchWord(), 200);
            return () => clearTimeout(timeoutId);
        }
    }, [typedWord, currentWord, gameState, fetchWord, level, toast]);

    const isCurrentlyIncorrect = gameState === 'playing' && typedWord.length > 0 && typedWord[typedWord.length - 1] !== currentWord[typedWord.length - 1];

    const renderGameState = () => {
        switch (gameState) {
            case 'idle':
                return (
                    <div className="text-center flex flex-col items-center gap-8">
                        <p className="text-lg md:text-xl max-w-2xl text-muted-foreground">Welcome to the digital frontier. Test your speed and accuracy against the machine. Press Start to jack in.</p>
                        <Button onClick={startGame} size="lg" className="text-2xl py-8 px-12 font-bold text-accent bg-transparent border-2 border-accent hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_20px_hsl(var(--accent))] transition-all duration-300">
                            START
                        </Button>
                    </div>
                );
            case 'loading':
                return <Loader2 className="size-16 animate-spin text-primary" />;
            case 'finished':
                return (
                    <div className="flex flex-col items-center gap-8 w-full">
                        <h2 className="text-3xl text-glow glitch" data-text="Run Complete">Run Complete</h2>
                        <Leaderboard scores={highScores} />
                        <Button onClick={startGame} size="lg" className="mt-4 text-xl py-6 px-10 font-bold text-accent bg-transparent border-2 border-accent hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_20px_hsl(var(--accent))] transition-all duration-300">
                            Play Again
                        </Button>
                    </div>
                );
            case 'playing':
                return (
                    <div className="w-full max-w-4xl flex flex-col items-center gap-8">
                        <StatsDisplay wpm={wpm} accuracy={accuracy} score={score} level={level} />
                        <WordDisplay word={currentWord} typed={typedWord} isIncorrect={isCurrentlyIncorrect} />
                        <p className="text-muted-foreground text-sm">Type the word above. No need to press Enter.</p>
                        <Button onClick={finishGame} variant="destructive" className="bg-destructive/50 hover:bg-destructive">End Run</Button>
                    </div>
                );
        }
    };
    
    return (
        <div className="w-full max-w-5xl flex items-center justify-center min-h-[50vh] p-4 md:p-8"
            onClick={() => inputRef.current?.focus()}>
            {renderGameState()}
            <input ref={inputRef} type="text" className="absolute opacity-0 w-0 h-0" autoFocus onBlur={(e) => e.target.focus()}/>
        </div>
    );
}
