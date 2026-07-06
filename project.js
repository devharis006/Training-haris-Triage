
const prompt = require("prompt-sync")();
let students = [

    {
        Name: "Haris",
        ID: 11201,
        Age: 21,
        Marks: [80, 75, 90]
    },

    {
        Name: "Ali",
        ID: 11202,
        Age: 22,
        Marks: [95, 92, 88]
    },

    {
        Name: "Ahmed",
        ID: 11203,
        Age: 23,
        Marks: [20, 10, 15]
    }

];


// Add Student Function

function addStudent(student) {

    students.push(student);
    console.log(students);

}

// Search Student Function

function searchStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].ID === id) {

            console.log("Student Found");
            console.log("ID: " + students[i].ID);
            console.log("Name: " + students[i].Name);
            console.log("Age: " + students[i].Age);
            console.log("----------------");

            return;

        }

    }

    console.log("Student not found");

}

// Delete Student Function

function deleteStudent(id) {

    students = students.filter(function(student) {

        return student.ID !== id;

    });

}

// Calculate Average Function

function calculateAverage(student) {

    let total = 0;

    for (let i = 0; i < student.Marks.length; i++) {

        total = total + student.Marks[i];

    }

    return total / student.Marks.length;

}

// Grade Function

function calculateGrade(avg) {

    if (avg >= 90) {

        return "A";

    }
    else if (avg >= 80) {

        return "B";

    }
    else if (avg >= 70) {

        return "C";

    }
    else if (avg >= 60) {

        return "D";

    }
    else {

        return "F";

    }

}

// Display Students Function

function displayStudents() {
    for (let i = 0; i < students.length; i++) {

        let average = calculateAverage(students[i]);

        let grade = calculateGrade(average);

        console.log("ID: " + students[i].ID);

        console.log("Name: " + students[i].Name);

        console.log("Age: " + students[i].Age);

        console.log("Average: " + average);

        console.log("Grade: " + grade);

        console.log("----------------");

    }

}

// Highest Average Student

function highestAverageStudent() {

    let topStudent = students[0];

    let highestAverage = calculateAverage(students[0]);

    for (let i = 1; i < students.length; i++) {

        let currentAverage = calculateAverage(students[i]);

        if (currentAverage > highestAverage) {
            highestAverage = currentAverage;
            topStudent = students[i];
        }
    }
    console.log("Top Student: " + topStudent.Name);
    console.log("Highest Average: " + highestAverage);
}

// Count A Grade Students

function countAGrades() {
    let count = 0;
    for (let i = 0; i < students.length; i++) {
        let average = calculateAverage(students[i]);
        let grade = calculateGrade(average);
        if (grade === "A") {
            count++;
        }
    }
    console.log("Total A Grade Students: " + count);
}

let choice;

while (choice !== 7) {

    console.log("\n===== Student Management System =====");
    console.log("1. Add Student");
    console.log("2. Search Student");
    console.log("3. Delete Student");
    console.log("4. Display Students");
    console.log("5. Highest Average Student");
    console.log("6. Count A Grade Students");
    console.log("7. Exit");

    choice = Number(prompt("Enter your choice: "));

    switch (choice) {

        case 1:

            let name = prompt("Enter Student Name: ");
            let id = Number(prompt("Enter Student ID: "));
            let age = Number(prompt("Enter Student Age: "));
            let m1 = Number(prompt("Enter Marks 1: "));
            let m2 = Number(prompt("Enter Marks 2: "));
            let m3 = Number(prompt("Enter Marks 3: "));

addStudent({
    Name: name,
    ID: id,
    Age: age,
    Marks: [m1, m2, m3]
});

console.log("Student Added Successfully.");

            break;

        case 2:

            let Searchid = Number(prompt("Enter Student ID: "));
            searchStudent(Searchid);

            break;

        case 3:

            let deleteid = Number(prompt("Enter Student ID to Delete: "));
            deleteStudent(deleteid);

            console.log("Student Deleted Successfully.");

            break;

        case 4:

            displayStudents();

            break;

        case 5:

            highestAverageStudent();

            break;

        case 6:

            countAGrades();

            break;

        case 7:

            console.log("Program Closed.");

            break;

        default:

            console.log("Invalid Choice.");
    }

}