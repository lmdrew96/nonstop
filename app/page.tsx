import { ClipButton } from "@/components/ClipButton";
import { getAllClips } from "@/lib/clips";

export default function Home() {
  const clips = getAllClips();

  return (
    <main className="flex flex-1 flex-col gap-6 bg-[var(--color-background)] px-4 py-6 sm:px-8">
      <h1 className="text-2xl font-semibold">NonStop</h1>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {clips.map((clip) => (
          <ClipButton key={clip.id} clip={clip} />
        ))}
      </div>
    </main>
  );
}
