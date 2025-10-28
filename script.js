let employees = [];
let idCounter = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const addBtn = document.getElementById("add-btn");
const messageDiv = document.getElementById("message");
const employeeList = document.getElementById("employee-list");

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    showMessage("Error: All fields are required!", "error");
    return;
  }

  const employee = {
    id: idCounter++,
    name,
    profession,
    age: parseInt(age)
  };

  employees.push(employee);
  showMessage("Success: Employee added!", "success");
  renderEmployees();

  // Clear inputs
  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";
});

function showMessage(msg, type) {
  messageDiv.textContent = msg;
  messageDiv.className = type;
}

function renderEmployees() {
  employeeList.innerHTML = "";

  if (employees.length === 0) {
    employeeList.innerHTML = "<p>Currently 0 employees.</p>";
    return;
  }

  employees.forEach(emp => {
    const card = document.createElement("div");
    card.className = "employee-card";
    card.innerHTML = `
      <p><strong>Name:</strong> ${emp.name}</p>
      <p><strong>Profession:</strong> ${emp.profession}</p>
      <p><strong>Age:</strong> ${emp.age}</p>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;
    employeeList.appendChild(card);
  });
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  renderEmployees();
}
