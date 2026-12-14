// ===== State =====
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// ===== DOM Elements =====
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const todoCount = document.querySelector("#todo-count");
const clearCompletedBtn = document.querySelector("#clear-completed");
const filterBtns = document.querySelectorAll(".filter-btn");

// ===== Functions =====

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

// Stops typed text like <b>hi</b> being treated as real HTML
const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const saveTodos = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const getFilteredTodos = () => {
  switch (currentFilter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
};

const updateCount = () => {
  const activeCount = todos.filter((todo) => !todo.completed).length;
  todoCount.textContent = `${activeCount} item${activeCount !== 1 ? "s" : ""} left`;
};

const renderTodos = () => {
  const filtered = getFilteredTodos();

  todoList.innerHTML = filtered
    .map(
      (todo) => `
        <li class="todo-item ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
          <input
            type="checkbox"
            ${todo.completed ? "checked" : ""}
            aria-label="Mark as ${todo.completed ? "incomplete" : "complete"}"
          >
          <span class="todo-text">${escapeHtml(todo.text)}</span>
          <button class="delete-btn" aria-label="Delete todo">&times;</button>
        </li>
      `,
    )
    .join("");

  updateCount();
};

const addTodo = (text) => {
  const newTodo = {
    id: generateId(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.unshift(newTodo);
  saveTodos();
  renderTodos();
};

const toggleTodo = (id) => {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
  saveTodos();
  renderTodos();
};

const deleteTodo = (id) => {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
};

const clearCompleted = () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
};

const setFilter = (filter) => {
  currentFilter = filter;
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  renderTodos();
};

// ===== Event Listeners =====

// Add todo
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    addTodo(text);
    input.value = "";
    input.focus();
  }
});

// Toggle and delete (event delegation)
todoList.addEventListener("click", (e) => {
  const todoItem = e.target.closest(".todo-item");
  if (!todoItem) return;

  const id = todoItem.dataset.id;

  if (e.target.type === "checkbox") {
    toggleTodo(id);
  }

  if (e.target.classList.contains("delete-btn")) {
    deleteTodo(id);
  }
});

// Filter buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
  });
});

// Clear completed
clearCompletedBtn.addEventListener("click", clearCompleted);

// ===== Initialize =====
renderTodos();
