let student = {
	name : "Steven",
	age : 19,
	grades : [12, 14, 8],
	average : 0
};

 
 let sum = 0; 
 let nbGrades = 0;
 
for (let grade of student.grades) {
    sum = sum + grade;
    nbGrades = nbGrades + 1;
}

console.log(sum);
console.log(nbGrades);

student.average = sum / nbGrades;

console.log(student.average);