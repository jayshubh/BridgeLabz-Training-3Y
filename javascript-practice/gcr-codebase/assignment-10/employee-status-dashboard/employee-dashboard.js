const apiUrl = "http://localhost:3002/employees";
const employeesContainer = document.getElementById("employees");
const errorMessage = document.getElementById("error");

function renderEmployee(employee) {
  const row = document.createElement("div");
  row.className = "employee";
  row.innerHTML = `
    <strong>${employee.name}</strong>
    <label>
      <input type="checkbox" ${employee.status === "active" ? "checked" : ""}>
      <span>${employee.status}</span>
    </label>
  `;

  const checkbox = row.querySelector("input");
  checkbox.addEventListener("change", () => {
    const previousStatus = employee.status;
    const nextStatus = previousStatus === "active" ? "inactive" : "active";
    employee.status = nextStatus;
    row.querySelector("span").textContent = nextStatus;

    const request = new XMLHttpRequest();
    request.open("PATCH", `${apiUrl}/${employee.id}`);
    request.setRequestHeader("Content-Type", "application/json");
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        errorMessage.textContent = "";
      } else {
        revertToggle();
      }
    };
    request.onerror = revertToggle;
    request.send(JSON.stringify({ status: nextStatus }));

    function revertToggle() {
      employee.status = previousStatus;
      checkbox.checked = previousStatus === "active";
      row.querySelector("span").textContent = previousStatus;
      errorMessage.textContent = "Unable to update employee status.";
    }
  });

  employeesContainer.appendChild(row);
}

const request = new XMLHttpRequest();
request.open("GET", apiUrl);
request.onload = () => {
  if (request.status >= 200 && request.status < 300) {
    JSON.parse(request.responseText).forEach(renderEmployee);
  } else {
    errorMessage.textContent = "Unable to load employees.";
  }
};
request.onerror = () => {
  errorMessage.textContent = "Unable to load employees.";
};
request.send();
