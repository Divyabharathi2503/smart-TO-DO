let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    filtered.forEach((task, index) => {
        const li = document.createElement("li");
        li.draggable = true;

        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <div class="task-info">
                <strong>${task.text}</strong>
                <small> (Due: ${task.dueDate || "No date"})</small>
            </div>
            <div class="task-buttons">
                <button onclick="toggleComplete(${index})">✔</button>
                <button onclick="editTask(${index})">✏</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        li.addEventListener("dragstart", () => {
            li.classList.add("dragging");
        });

        li.addEventListener("dragend", () => {
            li.classList.remove("dragging");
        });

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const dueDate = document.getElementById("dueDate").value;

    if (!text) {
        alert("Enter task!");
        return;
    }

    tasks.push({ text, dueDate, completed: false });
    saveTasks();
    renderTasks();
    document.getElementById("taskInput").value = "";
    document.getElementById("dueDate").value = "";
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
    }
}

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

renderTasks();