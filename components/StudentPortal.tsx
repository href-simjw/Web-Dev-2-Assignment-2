"use client";

import {useState} from 'react';

import {initialStudents} from '@/data/students';
import type {Student} from '@/data/students';

import StatsPanel from './StatsPanel';
import StudentList from './StudentList';
import AddStudent from './AddStudent';
import SearchBox from './SearchBox';
// dont forget to import add student and search box

const StudentPortal = () => {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [searchText, setSearchText] = useState('');

    const q = searchText.trim().toLowerCase();
    const visibleStudents = students.filter((student) =>
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(q)
    );

    const handleRemove = (id: number) => {
        setStudents((previous) => previous.filter((student) => student.id !== id));
    };

    const handleClearAll = () => {
        setStudents([]);
    };

    const handleAdd = (newStudent: Omit<Student, "id">) => {
        setStudents((previous) => {
            // brain hurt. finding the highest id in the current list of students and then add 1 so it's a unique id
            const nextId = Math.max(0, ...previous.map((student) => student.id)) + 1; 
            return [...previous, {id:nextId, ...newStudent}]
        });
    };

    return (
        <div className='space-y-12'>
            <StatsPanel students={students} />

            <section id='students' className='scroll-mt-24 space-y-4'>
                <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
                    <h2>Students</h2>
                    <button onClick={handleClearAll} className='bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-red-700 transition-colors self-start sm:self-auto'>
                        Clear All
                    </button>
                </div>
                {/* search box here */}
                <SearchBox value={searchText} onChange={setSearchText} />
                <StudentList students={visibleStudents} onRemove={handleRemove} />
            </section>

            <section id='add-student' className='scroll-mt-24 space-y-4'>
                <h2 className='text-2xl font-bold text-slate-900'>Add a student</h2>
                <AddStudent onAdd={handleAdd} />
            </section>
        </div>
    );
};

export default StudentPortal;