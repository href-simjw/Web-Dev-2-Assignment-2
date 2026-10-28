import StatsPanel from "@/components/StatsPanel";
import { initialStudents } from "@/data/students";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
      {/* Overview Sect - Stats */}
      <StatsPanel students={initialStudents} />

      {/* other member works */}
    </main>
  );
}