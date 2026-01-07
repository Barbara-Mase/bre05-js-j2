let students = [
	{
		name : "Steven",
		age : 18,
		average : 10
	},
	{
		name : "Jessica",
		age : 20,
		average : 13
	},
	{
		name : "Charlie",
		age : 17,
		average : 12
	},
];



for (let i = 0; i < students.length; i++) {
    for (let j = 0; j < Object.keys(students[i]).length; j++) {
        console.log("Nom : " + students[i].name + " Age : " + students[i].age + " Moyenne : " + students[i].average);
    }
}

