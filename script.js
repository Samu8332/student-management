
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

function addStudent() {

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let course = document.getElementById("course").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll Number already exists!");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        course: course
    };

    students.push(student);

    saveStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
}

function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.roll.toLowerCase().includes(search)
    );

    filtered.forEach((student) => {

        let row = document.createElement("tr");

        [student.name, student.roll, student.course].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let action = document.createElement("td");
        let button = document.createElement("button");

        button.textContent = "Delete";
        button.className = "delete";

        button.onclick = () => {
            students = students.filter(s => s.roll !== student.roll);
            saveStudents();
        };

        action.appendChild(button);
        row.appendChild(action);

        list.appendChild(row);
    });

    document.getElementById("count").textContent = students.length;
}

displayStudents();