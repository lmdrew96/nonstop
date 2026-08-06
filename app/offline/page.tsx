export default function OfflinePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
      <h1 className="text-2xl font-semibold">You&apos;re offline</h1>
      <p className="text-sm opacity-75">
        Clips you&apos;ve already played are cached and still work. Reconnect to load the rest of the board.
      </p>
    </main>
  );
}
