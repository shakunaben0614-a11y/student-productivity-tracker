
import json
from datetime import datetime

FILE_NAME = "tasks.json"


# Load saved tasks
def load_tasks():
    try:
        with open(FILE_NAME, "r") as file:
            return json.load(file)

    except FileNotFoundError:
        return []


# Save tasks
def save_tasks():
    with open(FILE_NAME, "w") as file:
        json.dump(tasks, file, indent=4)


tasks = load_tasks()


# Add a new task
def add_task():

    title = input("Enter task name: ")
    subject = input("Enter subject: ")

    while True:
        deadline = input("Enter deadline (YYYY-MM-DD): ")

        try:
            datetime.strptime(deadline, "%Y-%m-%d")
            break
        except ValueError:
            print("Invalid date! Use YYYY-MM-DD.")

    while True:
        priority = input("Priority (High/Medium/Low): ").capitalize()

        if priority in ["High", "Medium", "Low"]:
            break
        else:
            print("Enter High, Medium or Low.")

    task = {
        "title": title,
        "subject": subject,
        "deadline": deadline,
        "priority": priority,
        "completed": False
    }

    tasks.append(task)
    save_tasks()

    print("Task added successfully!")


# View all tasks
def view_tasks():

    if not tasks:
        print("No tasks available.")
        return

    for i, task in enumerate(tasks):

        status = "Completed" if task["completed"] else "Pending"

        print("\nTask Number:", i + 1)
        print("Title:", task["title"])
        print("Subject:", task.get("subject", "Not specified"))
        print("Deadline:", task.get("deadline", "Not specified"))
        print("Priority:", task.get("priority", "Not specified"))
        print("Status:", status)


# Complete a task
def complete_task():

    view_tasks()

    if not tasks:
        return

    try:
        number = int(input("\nEnter task number: "))

        if 1 <= number <= len(tasks):
            tasks[number - 1]["completed"] = True
            save_tasks()
            print("Task completed!")

        else:
            print("Invalid task number.")

    except ValueError:
        print("Please enter a valid number.")


# Delete a task
def delete_task():

    view_tasks()

    if not tasks:
        return

    try:
        number = int(input("\nEnter task number: "))

        if 1 <= number <= len(tasks):
            tasks.pop(number - 1)
            save_tasks()
            print("Task deleted!")

        else:
            print("Invalid task number.")

    except ValueError:
        print("Please enter a valid number.")


# Show progress statistics
def show_progress():

    total = len(tasks)

    completed = sum(1 for task in tasks if task["completed"])

    pending = total - completed

    if total > 0:
        progress = (completed / total) * 100
    else:
        progress = 0

    print("\n===== YOUR STUDY PROGRESS =====")

    print("Total Tasks:", total)
    print("Completed:", completed)
    print("Pending:", pending)

    print("Progress:", round(progress, 2), "%")


# Main application
while True:

    print("\n===== STUDENT PRODUCTIVITY TRACKER =====")

    print("1. Add Task")
    print("2. View Tasks")
    print("3. Complete Task")
    print("4. Delete Task")
    print("5. Show Progress")
    print("6. Exit")

    choice = input("\nEnter your choice: ")

    if choice == "1":
        add_task()

    elif choice == "2":
        view_tasks()

    elif choice == "3":
        complete_task()

    elif choice == "4":
        delete_task()

    elif choice == "5":
        show_progress()

    elif choice == "6":
        print("Thank you for using the tracker!")
        break

    else:
        print("Invalid choice. Try again.")
