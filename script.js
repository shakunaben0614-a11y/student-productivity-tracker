
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// ADD TASK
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

// COMPLETE TASK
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

// DELETE TASK
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    updateDashboard();
}

// UPDATE DASHBOARD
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

        dueDate.textContent = "Due: " + (
            task.dueDate
                ? new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                })
                : "No deadline"
        );

        dueDate.style.display = "block";
        dueDate.style.color = "#8064d8";
        dueDate.style.marginTop = "5px";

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

    // REFRESH CALENDAR WHEN TASKS CHANGE
    renderCalendar();
}

// WEEKLY STUDY CALENDAR

let currentWeek = new Date();

// GET MONDAY OF CURRENT WEEK
function getMonday(date) {
    const monday = new Date(date);
    const day = monday.getDay();

    monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);

    return monday;
}

// FORMAT DATE
function formatDate(date) {
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short"
    });
}

// DISPLAY CALENDAR
function renderCalendar() {
    const calendarGrid = document.getElementById("calendarGrid");
    const weekRange = document.getElementById("weekRange");

    if (!calendarGrid || !weekRange) return;

    calendarGrid.innerHTML = "";

    const monday = getMonday(currentWeek);
    const sunday = new Date(monday);

    sunday.setDate(monday.getDate() + 6);

    weekRange.textContent =
        formatDate(monday) + " - " + formatDate(sunday);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const dateString =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        const dayTasks = tasks.filter(
            task => task.dueDate === dateString
        );

        const dayCard = document.createElement("div");
        dayCard.className = "calendar-day";

        if (date.getTime() === today.getTime()) {
            dayCard.classList.add("today");
        }

        // DAY NAME
        const dayName = document.createElement("h4");
        dayName.textContent = date.toLocaleDateString("en-IN", {
            weekday: "short"
        });

        // DATE NUMBER
        const dateNumber = document.createElement("div");
        dateNumber.className = "date-number";
        dateNumber.textContent = date.getDate();

        dayCard.append(dayName, dateNumber);

        // TASKS FOR THIS DAY
        if (dayTasks.length === 0) {
            const empty = document.createElement("p");
            empty.className = "calendar-empty";
            empty.textContent = "No tasks";
            dayCard.appendChild(empty);
        } else {
            dayTasks.forEach(task => {
                const taskItem = document.createElement("div");
                taskItem.className = "calendar-task";

                taskItem.textContent =
                    task.name + " (" + (task.subject || "Other") + ")";

                if (task.completed) {
                    taskItem.style.textDecoration = "line-through";
                    taskItem.style.opacity = "0.6";
                }

                dayCard.appendChild(taskItem);
            });
        }

        calendarGrid.appendChild(dayCard);
    }
}

// PREVIOUS WEEK
document.getElementById("prevWeek").addEventListener("click", () => {
    currentWeek.setDate(currentWeek.getDate() - 7);
    renderCalendar();
});

// NEXT WEEK
document.getElementById("nextWeek").addEventListener("click", () => {
    currentWeek.setDate(currentWeek.getDate() + 7);
    renderCalendar();
});

// INITIAL LOAD
updateDashboard();
