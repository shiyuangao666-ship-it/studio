import NeonTypeGame from '@/components/game/NeonTypeGame';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 relative">
      <div className="absolute top-8 text-center w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-glow glitch" data-text="NeonType">
          NeonType
        </h1>
      </div>
      <NeonTypeGame />
    </main>
  );
}
