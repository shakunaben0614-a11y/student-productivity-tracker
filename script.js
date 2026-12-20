
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const subjectInput = document.getElementById("subjectInput");
    const priorityInput = document.getElementById("priorityInput");
    const dueDateInput = document.getElementById("dueDateInput");

    const taskName = input.value.trim();
    const subject = subjectInput.value;
    const priority = priorityInput ? priorityInput.value : "Medium";
    const dueDate = dueDateInput ? dueDateInput.value : "";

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
        priority: priority,
        dueDate: dueDate,
        completed: false
    });

    input.value = "";
    subjectInput.value = "";

    if (priorityInput) priorityInput.value = "Medium";
    if (dueDateInput) dueDateInput.value = "";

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

        // CHECKBOX
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // TASK DETAILS
        const details = document.createElement("div");
        details.className = "task-name";

        // TASK NAME
        const name = document.createElement("span");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        // SUBJECT
        const subject = document.createElement("small");
        subject.textContent = "Subject: " + (task.subject || "Other");
        subject.style.display = "block";
        subject.style.color = "#777";
        subject.style.marginTop = "6px";

        // PRIORITY
        const priority = document.createElement("small");
        priority.textContent = "Priority: " + (task.priority || "Medium");
        priority.style.display = "block";
        priority.style.marginTop = "5px";
        priority.style.fontWeight = "bold";

        if (task.priority === "High") {
            priority.style.color = "#e74c3c";
        } else if (task.priority === "Low") {
            priority.style.color = "#269b68";
        } else {
            priority.style.color = "#d99420";
        }

        // DUE DATE
        const dueDate = document.createElement("small");
        let dateText = "No deadline";

        if (task.dueDate) {
            const date = new Date(task.dueDate + "T00:00:00");

            dateText = date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
        }

        dueDate.textContent = "Due date: " + dateText;
        dueDate.style.display = "block";
        dueDate.style.color = "#5936a8";
        dueDate.style.marginTop = "5px";

        // ADD DETAILS
        details.append(name, subject, priority, dueDate);

        // DELETE BUTTON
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
