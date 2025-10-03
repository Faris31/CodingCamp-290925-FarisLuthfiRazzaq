// console.log("Hello World");

// logika yang akan di pakai todo
// 1. harus input todo
// 2. masukin input date
// 3. lalu akan diklik add todo

let todos = [];

function addTodo(event) {
  event.preventDefault();
  const todoInput = document.getElementById("todoInput");
  const dateInput = document.getElementById("dateInput");

  if (validateInput(todoInput.value, dateInput.value)) {
    let todo = {
      task: todoInput.value,
      date: dateInput.value,
      status: "proses", // default status
    };
    todos.push(todo);
    renderTodo();
    console.log(todos);
    todoInput.value = "";
    dateInput.value = "";
  }
}

function renderTodo() {
  const todoList = document.getElementById("todoList");
  if (todos.length === 0) {
    todoList.innerHTML = '<p class="text-center" id="noTodoMessage">No todo</p>';
    return;
  }

  let tableHTML = `
    <table class="min-w-full border rounded-lg shadow-lg">
      <thead>
        <tr>
          <th class="px-4 py-2 border-b text-center">Task</th>
          <th class="px-4 py-2 border-b text-center">Due Date</th>
          <th class="px-4 py-2 border-b text-center">Status</th>
          <th class="px-4 py-2 border-b text-center">Action</th>
        </tr>
      </thead>
      <tbody>
  `;

  todos.forEach((todo, index) => {
    tableHTML += `
      <tr>
        <td class="px-4 py-2 border-b font-bold">${todo.task}</td>
        <td class="px-4 py-2 border-b text-sm">${todo.date}</td>
        <td class="px-4 py-2 border-b text-sm">
          <span class="${
            todo.status === "done" ? "text-white font-bold" : "text-red-600 font-bold"
          }">${todo.status}</span>
        </td>
        <td class="px-4 py-2 text-center border-b">
          ${
            todo.status === "proses"
              ? `<button onclick="changeStatus(${index})" class="ml-2 bg-blue-500 text-white rounded px-3 py-1">Done</button>`
              : ""
          }
          <button onclick="deleteTodo(${index})" class="bg-red-500  text-white rounded px-3 py-1">Delete</button>
        </td>
      </tr>
    `;
  });

  tableHTML += `
      </tbody>
    </table>
  `;

  todoList.innerHTML = tableHTML;
}

function changeStatus(index) {
  if (todos[index].status === "proses") {
    todos[index].status = "done";
  } else {
    todos[index].status = "proses";
  }
  renderTodo();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodo();
}
// todoList.innerHTML += `<li class="border p-[2]">Hapus Todo</li>`;

function filterTodo() {
  const filterValue = document.getElementById("filterInput").value.toLowerCase();
  const todoList = document.getElementById("todoList");

  // Jika filter kosong, tampilkan semua todo
  if (!filterValue) {
    renderTodo();
    return;
  }

  // Filter todos berdasarkan kata kunci pada task
  const filteredTodos = todos
    .map((todo, index) => ({ ...todo, originalIndex: index }))
    .filter((todo) => todo.task.toLowerCase().includes(filterValue));

  if (filteredTodos.length === 0) {
    todoList.innerHTML = '<p class="text-center" id="noTodoMessage">No todo</p>';
    return;
  }

  let tableHTML = `
    <table class="min-w-full border rounded-lg">
      <thead>
        <tr>
          <th class="px-4 py-2 border-b text-center">Task</th>
          <th class="px-4 py-2 border-b text-center">Due Date</th>
          <th class="px-4 py-2 border-b text-center">Status</th>
          <th class="px-4 py-2 border-b text-center">Action</th>
        </tr>
      </thead>
      <tbody>
  `;

  filteredTodos.forEach((todo) => {
    tableHTML += `
      <tr>
        <td class="px-4 py-2 border-b font-bold">${todo.task}</td>
        <td class="px-4 py-2 border-b text-sm">${todo.date}</td>
        <td class="px-4 py-2 border-b text-sm">
          <span class="${
            todo.status === "done" ? "text-green-600 font-bold" : "text-yellow-600 font-bold"
          }">${todo.status}</span>
        </td>
        <td class="px-4 py-2 border-b">
          ${
            todo.status === "proses"
              ? `<button onclick="changeStatus(${todo.originalIndex})" class="text-center ml-2 bg-blue-500 text-white rounded px-3 py-1">Done</button>`
              : ""
          }
          <button onclick="deleteTodo(${
            todo.originalIndex
          })" class="bg-red-500 text-white rounded px-3 py-1">Delete</button>
        </td>
      </tr>
    `;
  });

  tableHTML += `
      </tbody>
    </table>
  `;

  todoList.innerHTML = tableHTML;
}

function validateInput(todo, date) {
  if (todo === "" || date === "") {
    alert("Todo and date are required");
    return false;
  }
  // Check if date is valid
  return true;
}
