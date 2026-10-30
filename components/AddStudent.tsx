"use client"

import {useState} from 'react';
import type {Student} from '@/data/students';

interface AddStudentProp {
    onAdd: (student: Omit<Student, "id">) => void;
}

const AddStudent = ({onAdd}: AddStudentProp) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [grade, setGrade] = useState("9");
    const [average, setAverage] = useState("70");

    const handleAdd = () => {
        if (firstName.trim() === '' || lastName.trim() === '') {
            return;
        }

        onAdd({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            grade: Number(grade),
            average: Number(average),
        });

        // need to reset or this breaks. dont fuck with it
        setFirstName('');
        setLastName('');
        setGrade('9');
        setAverage('70');
    };

    return (
        <div className='bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                <div>
                    <label htmlFor="first-name" className='block text-sm font-semibold text-slate-700 mb-1'>
                        First Name
                    </label>
                    <input type="text"
                        id='first-name'
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className='w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500' 
                        />
                </div>

                <div>
                    <label htmlFor="last-name" className='block text-sm font-semibold text-slate-700 mb-1'>
                        Last Name
                    </label>
                    <input type="text"
                        id='last-name'
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className='w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500' />
                </div>

                <div>
                    <label htmlFor="grade" className='block text-sm font-semibold text-slate-700 mb-1'>
                        Grade
                    </label>
                    <input type="text"
                        id='grade'
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className='w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500' />
                </div>

                <div>
                    <label htmlFor="average" className='block text-sm font-semibold text-slate-700 mb-1'>
                        Average
                    </label>
                    <input type="text"
                        id='average'
                        value={average}
                        onChange={(e) => setAverage(e.target.value)}
                        className='w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500' />
                </div>
            </div>

            <button onClick={handleAdd} className='bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors'>
                Add Student
            </button>
        </div>
    )
}

export default AddStudent;