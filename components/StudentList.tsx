import type { Student } from "@/data/students";
import StudentCard from "./StudentCard";

interface slProps {
    students: Student[];
    onRemove: (id: number) => void;
}

const StudentList = ({students, onRemove}: slProps) => {
    if (students.length === 0) {
        return (
            <p className="bg-white p-6 rounded-2xl border border-slate-200 text-slate-600 text-center">
                No students to show
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.map((student) => (
                <StudentCard key={student.id} student={student} onRemove={onRemove} />
            ))}
        </div>
    )
};

export default StudentList;