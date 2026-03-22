function toggleTheme() {
  const html = document.documentElement;
  const button = document.getElementById("themeToggle");

  html.classList.toggle("dark");

  const isDark = html.classList.contains("dark");
  button.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function addTask() {
  const input = document.getElementById("input");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div class="task-actions">
            <button class="action done" onclick="markDone(this.closest('li'))">✓</button>
            <button class="action important" onclick="markImportant(this.closest('li'))">!</button>
            <button class="action remove" onclick="removeTask(this.closest('li'))">✕</button>
        </div>
    `;

  document.getElementById("tasks").appendChild(li);
  input.value = "";
}

function markDone(item) {
  item.classList.toggle("finished");
}

function markImportant(item) {
  item.classList.toggle("important");
}

function removeTask(item) {
  if (!item.classList.contains("finished")) {
    alert("Complete a tarefa antes de excluir!");
    return;
  }
  item.style.transform = "scale(0.9)";
  item.style.opacity = "0";
  setTimeout(() => item.remove(), 200);
}
