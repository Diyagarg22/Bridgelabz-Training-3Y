const API_URL = "http://localhost:3002/employees";
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      const employees = JSON.parse(xhr.responseText);
      message.textContent = "";
      employeeList.replaceChildren();
      employees.forEach(renderEmployee);
    } else {
      message.textContent = "Could not load employees.";
      message.className = "error";
    }
  };
  xhr.onerror = function () {
    message.textContent = "Network error while loading employees.";
    message.className = "error";
  };
  xhr.send();
}

function renderEmployee(employee) {
  const row = document.createElement("div");
  row.className = "employee";
  row.dataset.id = employee.id;

  const info = document.createElement("div");
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = employee.name;
  const status = document.createElement("span");
  status.className = "status";
  status.textContent = employee.status;
  info.append(name, status);

  const button = document.createElement("button");
  button.className = "toggle";
  button.type = "button";
  button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
  button.addEventListener("click", function () {
    toggleStatus(employee, status, button);
  });

  row.append(info, button);
  employeeList.append(row);
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Optimistically update the UI before the server responds.
  employee.status = newStatus;
  statusElement.textContent = newStatus;
  button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
  button.disabled = true;
  message.textContent = "";

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${API_URL}/${employee.id}`);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    button.disabled = false;
    if (xhr.status < 200 || xhr.status >= 300) {
      revert();
    }
  };
  xhr.onerror = function () {
    button.disabled = false;
    revert();
  };

  function revert() {
    employee.status = oldStatus;
    statusElement.textContent = oldStatus;
    button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
    message.textContent = "Error: status update failed. The old status has been restored.";
    message.className = "error";
  }

  xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();
