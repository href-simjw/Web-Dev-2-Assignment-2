import { Student } from "@/data/students";

// props
export interface StatsPanelProps {
  students: Student[];
}

// stats panel
const StatsPanel = ({ students }: StatsPanelProps) => {
  // calculate the required metrics
  const totalStudents = students.length;
  const honourRollCount = students.filter((s) => s.average >= 80).length;
  const grade12Count = students.filter((s) => s.grade === 12).length;

  return (
    <section id="overview" className="scroll-mt-24 space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">School Overview</h2>

      {/* Grid displaying the three required metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Card 1: Total Enrolled */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider">
            Total Students
          </p>
          <p className="text-3xl font-extrabold text-blue-600 mt-2">
            {totalStudents}
          </p>
        </div>

        {/* Card 2: Honour Roll */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider">
            Honour Roll (&ge;80%)
          </p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-2">
            {honourRollCount}
          </p>
        </div>

        {/* Card 3: Grade 12s */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider">
            Graduating (Grade 12)
          </p>
          <p className="text-3xl font-extrabold text-indigo-600 mt-2">
            {grade12Count}
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsPanel;