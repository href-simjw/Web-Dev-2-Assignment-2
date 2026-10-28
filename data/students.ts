// student interface
export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  grade: number; // 9 through 12
  average: number; // 0 through 100
}

// mocked student data
export const initialStudents: Student[] = [
  { id: 1, firstName: "Zara", lastName: "Ahmed", grade: 12, average: 88 },
  { id: 2, firstName: "Liam", lastName: "Smith", grade: 10, average: 74 },
  { id: 3, firstName: "Maya", lastName: "Lin", grade: 12, average: 92 },
  { id: 4, firstName: "Ethan", lastName: "Brown", grade: 9, average: 65 },
  { id: 5, firstName: "Sophia", lastName: "Davis", grade: 11, average: 81 },
  { id: 6, firstName: "Jackson", lastName: "Wilson", grade: 10, average: 79 },
  { id: 7, firstName: "Olivia", lastName: "Taylor", grade: 11, average: 85 },
  { id: 8, firstName: "Noah", lastName: "Anderson", grade: 9, average: 70 },
];