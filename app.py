
import streamlit as st
import json
from datetime import date

FILE_NAME = "tasks.json"

# Page configuration
st.set_page_config(
    page_title="Student Productivity Tracker",
    page_icon="📚",
    layout="wide"
)


# Load tasks
def load_tasks():
    try:
        with open(FILE_NAME, "r") as file:
            return json.load(file)

    except FileNotFoundError:
        return []

    except json.JSONDecodeError:
        st.error("Your tasks file contains invalid JSON.")
        return []


# Save tasks
def save_tasks():
    with open(FILE_NAME, "w") as file:
        json.dump(tasks, file, indent=4)


# Load saved data
tasks = load_tasks()


# Heading
st.title("📚 Student Productivity Tracker")
st.write("Organise your studies and monitor your progress.")

st.divider()


# Calculate statistics
total = len(tasks)

completed = sum(
    1 for task in tasks if task.get("completed", False)
)

pending = total - completed

progress = completed / total if total > 0 else 0


# Display statistics
col1, col2, col3 = st.columns(3)

col1.metric("Total Tasks", total)
col2.metric("Completed", completed)
col3.metric("Pending", pending)

st.subheader("Overall Study Progress")

st.progress(progress)

st.write(f"{progress * 100:.1f}% completed")

st.divider()


# Add a task
st.header("➕ Add New Task")

with st.form("add_task_form"):

    title = st.text_input("Task Name")

    subject = st.text_input("Subject")

    deadline = st.date_input(
        "Deadline",
        min_value=date.today()
    )

    priority = st.selectbox(
        "Priority",
        ["High", "Medium", "Low"]
    )

    submitted = st.form_submit_button("Add Task")

    if submitted:

        if title.strip() and subject.strip():

            tasks.append({
                "title": title.strip(),
                "subject": subject.strip(),
                "deadline": deadline.isoformat(),
                "priority": priority,
                "completed": False
            })

            save_tasks()

            st.success("Task added successfully!")

            st.rerun()

        else:
            st.warning("Please enter both task name and subject.")


st.divider()


# Display tasks
st.header("📋 Your Tasks")

if not tasks:

    st.info("No tasks yet. Add your first task!")

else:

    for i, task in enumerate(tasks):

        status = (
            "Completed"
            if task.get("completed", False)
            else "Pending"
        )

        with st.expander(
            f"{task['title']} — {status}"
        ):

            st.write("Subject:", task.get("subject", "Not specified"))

            st.write("Deadline:", task.get("deadline", "Not specified"))

            st.write("Priority:", task.get("priority", "Not specified"))

            if not task.get("completed", False):

                if st.button("Mark Completed", key=f"complete_{i}"):

                    tasks[i]["completed"] = True

                    save_tasks()

                    st.rerun()

            else:

                st.success("This task is completed!")

            if st.button("Delete Task", key=f"delete_{i}"):

                tasks.pop(i)

                save_tasks()

                st.rerun()


st.divider()


# Subject-wise task count
st.header("📊 Subject-wise Statistics")

if tasks:

    subject_counts = {}

    for task in tasks:

        subject = task.get("subject", "Other")

        subject_counts[subject] = (
            subject_counts.get(subject, 0) + 1
        )

    st.bar_chart(subject_counts)

else:

    st.info("Add tasks to see your subject statistics.")
