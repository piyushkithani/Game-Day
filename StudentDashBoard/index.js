// You need to create a Student Ranking Dashboard where a list of students with their scores is displayed. Users should be able to sort the list by the highest score and also search for a specific student by name.

// Features to Implement:

// Display a Table/List of Students.
// Each student should have a name and a score.
// Example: Name Score Alice 85 Bob 92 Charlie 78

// Sorting by Score (Descending Order)

// Add a "Sort by Score" button. When clicked, students should be sorted from highest to lowest score.
// Search Filter for Student Name

// Add an input box where users can type a student’s name. Filter the list to only show matching students as the user types.
let table= document.querySelector("#table")
let studentsList =[
    {
        name:"Bhoomit",
        marks:"40"
    },
    {
        name:"Piyush",
        marks:"90"
    },
    {
        name:"Manav",
        marks:"10"
    },
    {
        name:"shweta",
        marks:"92"
    },
    {
        name:"pk",
        marks:"99"
    }
]
for(let i of studentsList){
    let td1= document.createElement("td")
    let td2= document.createElement("td")
    td1.textContent=i.name;
    td2.textContent=i.marks;

    let tr= document.createElement("tr")
    tr.appendChild(td1)
    tr.appendChild(td2)
    table.appendChild(tr)
}
