import type {Student} from "@/data/students";
import {useState} from "react";

interface scProps {
    student: Student;
    onRemove: (id: number) => void;
}

const StudentCard = ({student, onRemove}: scProps) => {
    const [showDetails, setShow] = useState(false);

    const isHR = student.average >= 80;

    return (
        <section>
            <div>
                <h3 className='text-lg font-bold text-slate-900'>
                    {student.firstName} {student.lastName}
                </h3>
                <p className="text-sm text-slate-600">Grade {student.grade}</p>
            </div>

            {showDetails && (
                <div className="flex items-center gap-3 text-sm">
                    <span className="font-semibold text-slate-900">
                        Average: {student.average}%
                    </span>

                    {isHR && (
                        <img src="https://png.pngtree.com/png-vector/20220724/ourmid/pngtree-honor-badge-icon-seal-honor-symbol-vector-png-image_38125436.png" 
                            alt="Honour Roll" 
                            style={{
                                width: 30,
                                height: 30,
                            }}
                            />
                    )}
                </div>
            )}

            <div>
                <button
                    onClick={() => setShow((previous) => !previous)}
                    className="bg-blue-600 text-white text-sm font-semibold px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors ml-1"
                >
                    {showDetails ? "Hide Details" : "Show details"}
                </button>

                <button
                    onClick={() => onRemove(student.id)}
                    className="bg-white text-red-600 border border-red-200 text-sm font-semibold px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                    Remove
                </button>
            </div>
        </section>
    );
};

export default StudentCard;