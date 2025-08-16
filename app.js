// On page load, show alert
window.addEventListener("load", () => {
    alert("Welcome to the Skills Test!");
});
// Get elements
const form = document.querySelector("form");
const inputs = form.querySelectorAll("input");
const tableBody = document.querySelector("table tbody");
// Create message div below the form
const message = document.createElement("p");
form.appendChild(message);
// Student counter
const counter = document.createElement("h3");
counter.textContent = `Total Students: ${tableBody.rows.length}`;
document.querySelector("section").insertBefore(counter, tableBody.parentElement);

// Submit event
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let allFilled = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
        }
    });
    if (!allFilled) {
        message.textContent = "Please fill in all fields!";
        message.style.color = "red";
    } else {
        message.textContent = "Form submitted successfully!";
        message.style.color = "green";
    }
});
// Create wrapper div for buttons
const btnWrapper = document.createElement("div");
btnWrapper.style.display = "flex";
btnWrapper.style.justifyContent = "center";
btnWrapper.style.gap = "20px";
btnWrapper.style.margin = "20px 0";
// Change Theme button
const themeBtn = document.createElement("button");
themeBtn.textContent = "Change Theme";
btnWrapper.appendChild(themeBtn);
// Add Student button
const addStudentBtn = document.createElement("button");
addStudentBtn.textContent = "Add Student";
btnWrapper.appendChild(addStudentBtn);

// Insert wrapper before footer
document.body.insertBefore(btnWrapper, document.querySelector("footer"));

// Change theme toggle
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
// Smooth scroll for nav links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});
// Add Student functionality
addStudentBtn.addEventListener("click", () => {
    const name = prompt("Enter Student Name:");
    const age = prompt("Enter Student Age:");
    const skill = prompt("Enter Student Skill:");
    if (name && age && skill) {
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${name}</td>
            <td>${age}</td>
            <td>${skill}</td>
        `;
        tableBody.appendChild(newRow);
        counter.textContent = `Total Students: ${tableBody.rows.length}`;
    }
});
