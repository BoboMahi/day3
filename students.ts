interface Student {
    name: string;
    grade: number;
}

const students: Student[] = [
    { name: "Ana", grade: 5 },
    { name: "Ivo", grade: 1 },
    { name: "Maja", grade: 4 },
    { name: "Luka", grade: 2 },
];

students.forEach((s) => {
    console.log(`${s.name}: ${s.grade} ${s.grade >= 2 ? "prolaz" : "pad"}`);
});

const suma = students.reduce((acc, s) => acc + s.grade, 0);
const prosjek = (suma / students.length);
const pali = students.filter((s) => s.grade < 2);

console.log(`Prosjek: ${prosjek.toFixed(2)}`);
console.log(`Broj studenata koji su pali: ${pali.length}`);