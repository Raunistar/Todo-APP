// Select DOM elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const themeToggle = document.getElementById("theme-toggle");
const clearBtn = document.getElementById("clearBtn");

// Load tasks on page load
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  setUpTheme();
});

// Add task button
addBtn.addEventListener("click", addTask);

// Clear all tasks button
clearBtn.addEventListener("click", clearAllTasks);

// Theme toggle button
themeToggle.addEventListener("click", switchTheme);

// Add Task Function
function addTask() {
  const taskText = todoInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  createTaskElement(taskText);
  saveTask(taskText);
  todoInput.value = "";
}

// Create Task Element
function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.innerText = taskText;

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  li.prepend(checkbox);

  // Delete Icon
  const span = document.createElement("span");
  span.innerText = "✖";
  li.appendChild(span);

  todoList.appendChild(li);

  // Checkbox Change
  checkbox.addEventListener("change", function () {
    li.classList.toggle("completed");
    updateTaskCompletion(taskText, li.classList.contains("completed"));
  });

  // Delete Task
  span.addEventListener("click", function () {
    li.remove();
    deleteTask(taskText);
  });
}

// Save Task
function saveTask(taskText) {
  let tasks = getTasks();
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks
function loadTasks() {
  let tasks = getTasks();
  tasks.forEach((task) => {
    createTaskElement(task.text);
    if (task.completed) {
      const taskElements = todoList.getElementsByTagName("li");
      for (let li of taskElements) {
        if (li.textContent.includes(task.text)) {
          li.classList.add("completed");
          li.querySelector("input").checked = true;
        }
      }
    }
  });
}

// Get Tasks
function getTasks() {
  let tasks = localStorage.getItem("tasks");
  return tasks ? JSON.parse(tasks) : [];
}

// Update Completion
function updateTaskCompletion(taskText, isCompleted) {
  let tasks = getTasks();
  tasks.forEach((task) => {
    if (task.text === taskText) {
      task.completed = isCompleted;
    }
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete Task
function deleteTask(taskText) {
  let tasks = getTasks();
  tasks = tasks.filter((task) => task.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Clear All Tasks
function clearAllTasks() {
  todoList.innerHTML = "";
  localStorage.removeItem("tasks");
}

// Theme Setup
function setUpTheme() {
  let savedTheme = localStorage.getItem("theme");
  if (!savedTheme) {
    savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

// Switch Theme
function switchTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);
}

// Update Icon
function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector("i");
  icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
}
