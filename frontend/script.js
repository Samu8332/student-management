
const API_URL = "http://localhost:5000/api/students";

let students = [];

// Fetch students from MongoDB
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }

        students = await response.json();

        displayStudents();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to connect to backend!");
    }
}

// Add Student
async function addStudent() {

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                roll,
                course
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to add student");
            return;
        }

        alert("Student Added Successfully!");

        document.getElementById("name").value = "";
        document.getElementById("roll").value = "";
        document.getElementById("course").value = "";

        await loadStudents();

    } catch (error) {
        console.error("Error:", error);
        alert("Backend connection failed!");
    }
}

// Display Students
function displayStudents() {

    const list = document.getElementById("studentList");

    const search = document.getElementById("search")
        .value.toLowerCase().trim();

    list.innerHTML = "";

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.roll.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search)
    );

    filtered.forEach(student => {

        const row = document.createElement("tr");

        [student.name, student.roll, student.course]
            .forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

        const action = document.createElement("td");

        const button = document.createElement("button");

        button.textContent = "Delete";
        button.className = "delete";

        button.onclick = () => deleteStudent(student._id);

        action.appendChild(button);
        row.appendChild(action);

        list.appendChild(row);
    });

    // Dashboard Statistics
    document.getElementById("count").textContent =
        students.length;

    document.getElementById("courseCount").textContent =
        new Set(
            students.map(s => s.course.toLowerCase())
        ).size;

    document.getElementById("latestStudent").textContent =
        students.length > 0
            ? students[0].name
            : "None";

    document.getElementById("emptyMessage").textContent =
        filtered.length === 0
            ? "No students found!"
            : "";
}

// Delete Student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to delete student");
            return;
        }

        alert("Student Deleted Successfully!");

        await loadStudents();

    } catch (error) {
        console.error("Error:", error);
        alert("Backend connection failed!");
    }
}

// Search Students
document.getElementById("search").addEventListener("input", displayStudents);

// Initial Load
loadStudents();
