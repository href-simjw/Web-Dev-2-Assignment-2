// navbar
const Navbar = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* School Branding */}
        <div className="flex items-center gap-2">
          <span className="bg-blue-600 text-white font-black text-xl px-3 py-1 rounded-lg">
            NGHS
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            New Generation High School
          </h1>
        </div>

        {/* Section Navigation Links */}
        <nav className="flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a
            href="#overview"
            className="hover:text-blue-600 transition-colors"
          >
            Overview
          </a>
          <a
            href="#students"
            className="hover:text-blue-600 transition-colors"
          >
            Students
          </a>
          <a
            href="#add-student"
            className="hover:text-blue-600 transition-colors"
          >
            Add a student
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;