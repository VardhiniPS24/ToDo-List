const form = document.getElementById("taskForm");
const tableBody = document.getElementById("taskTable");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = document.getElementById("taskName").value;
  const startDate = document.getElementById("startDate").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;
  const status = document.getElementById("status").value;

  addTaskRow(task, startDate, dueDate, priority, status);
  form.reset();
});

function addTaskRow(task, startDate, dueDate, priority, status) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${task}</td>
    <td>${startDate}</td>
    <td>${dueDate}</td>
    <td>${priority}</td>
    <td>${status}</td>
    <td>
      <button class="edit-btn" onclick="editTask(this)">Edit</button>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    </td>
  `;

  tableBody.appendChild(row);
}

function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
}

function editTask(btn) {
  const row = btn.parentElement.parentElement;
  const cells = row.querySelectorAll("td");

  document.getElementById("taskName").value = cells[0].textContent;
  document.getElementById("startDate").value = cells[1].textContent;
  document.getElementById("dueDate").value = cells[2].textContent;
  document.getElementById("priority").value = cells[3].textContent;
  document.getElementById("status").value = cells[4].textContent;

  deleteTask(btn);
  
}
