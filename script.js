
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const subjectInput = document.getElementById("subjectInput");

    const taskName = input.value.trim();
    const subject = subjectInput.value;

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    if (subject === "") {
        alert("Please select a subject!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        subject: subject,
        completed: false
    });

    input.value = "";
    subjectInput.value = "";

    saveTasks();
    updateDashboard();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    updateDashboard();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    updateDashboard();
}

function updateDashboard() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressFill").style.width =
        progress + "%";

    document.getElementById("progressText").textContent =
        progress + "% completed";

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const details = document.createElement("div");
        details.className = "task-name";

        const name = document.createElement("span");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        const subject = document.createElement("small");
        subject.textContent = task.subject || "Other";
        subject.style.display = "block";
        subject.style.color = "#777";
        subject.style.marginTop = "5px";

        details.append(name, subject);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(checkbox, details, deleteButton);
        taskList.appendChild(li);
    });
}

updateDashboard();
