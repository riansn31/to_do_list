function addTask() {
  var input = document.getElementById("input");
  var newTask = input.value.trim();
  if (newTask !== "") {
    var item = document.createElement("li");
    item.innerHTML =
      '<span class="task-text"></span>' +
      '<div class="task-actions">' +
      '  <button class="action done" onclick="markDone(this.closest(\'li\'))">✓</button>' +
      '  <button class="action important" onclick="markImportant(this.closest(\'li\'))">!</button>' +
      '  <button class="action remove" onclick="removeTask(this.closest(\'li\'))">✕</button>' +
      "</div>";

    item.querySelector(".task-text").textContent = newTask;
    document.getElementById("tasks").appendChild(item);

    input.value = "";
    input.placeholder = "Add another task...";
  }
}

function markDone(item) {
  if (!item) return;
  item.classList.toggle("finished");
}

function markImportant(item) {
  if (!item) return;
  item.classList.toggle("important");
}

function removeTask(item) {
  if (!item) return;
  if (!item.classList.contains("finished")) {
    alert("Mark the task done first before removing.");
    return;
  }
  item.remove();
}
