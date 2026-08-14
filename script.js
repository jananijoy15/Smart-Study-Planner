let studyTasks = JSON.parse(
    localStorage.getItem("studyTasks")
) || [];


// Display tasks when page loads
displayTasks();
updateStats();


// Add Study Task
function addStudyTask() {

    const subject =
        document.getElementById("subject").value.trim();

    const topic =
        document.getElementById("topic").value.trim();

    const examDate =
        document.getElementById("examDate").value;

    const hours =
        document.getElementById("hours").value;

    const priority =
        document.getElementById("priority").value;


    // Validation
    if (
        subject === "" ||
        topic === "" ||
        examDate === "" ||
        hours === "" ||
        priority === ""
    ) {

        alert("Please fill all the details.");

        return;
    }


    // Create task
    const task = {

        id: Date.now(),

        subject: subject,

        topic: topic,

        examDate: examDate,

        hours: hours,

        priority: priority,

        completed: false

    };


    // Add task
    studyTasks.push(task);


    // Save to Local Storage
    localStorage.setItem(
        "studyTasks",
        JSON.stringify(studyTasks)
    );


    // Clear form
    document.getElementById("subject").value = "";
    document.getElementById("topic").value = "";
    document.getElementById("examDate").value = "";
    document.getElementById("hours").value = "";
    document.getElementById("priority").value = "";


    // Update page
    displayTasks();
    updateStats();


    alert("Study task added successfully! 📚");


    // Scroll to tasks
    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth"
    });
}


// Display Tasks
function displayTasks() {

    const container =
        document.getElementById("taskContainer");


    container.innerHTML = "";


    // No tasks
    if (studyTasks.length === 0) {

        container.innerHTML = `
            <div class="empty-task">

                <span>📚</span>

                <p>
                    No study tasks added yet.
                </p>

            </div>
        `;

        return;
    }


    // Display each task
    studyTasks.forEach(function(task) {

        const card =
            document.createElement("div");


        card.className =
            "task-card";


        if (task.completed) {

            card.classList.add("completed");

        }


        // Priority class
        let priorityClass = "";

        if (task.priority === "High") {
            priorityClass = "priority-high";
        }

        else if (task.priority === "Medium") {
            priorityClass = "priority-medium";
        }

        else {
            priorityClass = "priority-low";
        }


        card.innerHTML = `

            <h3>
                📚 ${task.subject}
            </h3>

            <p>
                📖 <strong>Topic:</strong>
                ${task.topic}
            </p>

            <p>
                📅 <strong>Exam Date:</strong>
                ${task.examDate}
            </p>

            <p>
                ⏰ <strong>Study Hours:</strong>
                ${task.hours} hour(s)
            </p>

            <span class="priority ${priorityClass}">
                🎯 ${task.priority} Priority
            </span>


            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleComplete(${task.id})">

                    ${
                        task.completed
                        ? "↩️ Mark Pending"
                        : "✅ Mark Complete"
                    }

                </button>


                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">

                    🗑️ Delete

                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


// Mark Complete / Pending
function toggleComplete(id) {

    studyTasks =
        studyTasks.map(function(task) {

            if (task.id === id) {

                task.completed =
                    !task.completed;

            }

            return task;

        });


    // Save
    localStorage.setItem(
        "studyTasks",
        JSON.stringify(studyTasks)
    );


    displayTasks();
    updateStats();

}


// Delete Task
function deleteTask(id) {

    studyTasks =
        studyTasks.filter(function(task) {

            return task.id !== id;

        });


    // Save
    localStorage.setItem(
        "studyTasks",
        JSON.stringify(studyTasks)
    );


    displayTasks();
    updateStats();

}


// Update Statistics
function updateStats() {

    const totalTasks =
        document.getElementById("totalTasks");

    const completedTasks =
        document.getElementById("completedTasks");

    const pendingTasks =
        document.getElementById("pendingTasks");


    const completed =
        studyTasks.filter(function(task) {

            return task.completed === true;

        }).length;


    const pending =
        studyTasks.length - completed;


    totalTasks.textContent =
        studyTasks.length;


    completedTasks.textContent =
        completed;


    pendingTasks.textContent =
        pending;

}