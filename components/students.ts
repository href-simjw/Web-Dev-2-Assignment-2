export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    grade: number;
    average: number;
}

export const students: Student[] = [
    {
        id: 1,
        firstName: "Yuji",
        lastName: "Itadori",
        grade: 9,
        average: 78,
    },
    {
        id: 2,
        firstName: "Megumi",
        lastName: "Fushiguro",
        grade: 10,
        average: 85,
    },
    {
        id: 3,
        firstName: "Nobara",
        lastName: "Kugisaki",
        grade: 11,
        average: 82,
    },
    {
        id: 4,
        firstName: "Satoru",
        lastName: "Gojo",
        grade: 12,
        average: 99,
    },
    {
        id: 5,
        firstName: "Maki",
        lastName: "Zenin",
        grade: 12,
        average: 88,
    },
    {
        id: 6,
        firstName: "Toge",
        lastName: "Inumaki",
        grade: 11,
        average: 76,
    },
    {
        id: 7,
        firstName: "Panda",
        lastName: "Panda",
        grade: 10,
        average: 74,
    },
    {
        id: 8,
        firstName: "Yuta",
        lastName: "Okkotsu",
        grade: 12,
        average: 97,
    },
];