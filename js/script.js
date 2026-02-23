let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let title = document.getElementById("title").value;
    let priority = document.getElementById("priority").value;

    if (title === "" || priority === "") {
        alert("Please fill all fields");
        return;
    }

    let task = {
        id: Date.now(),
        title: title,
        priority: priority,
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasks();
    displayTasks();

    document.getElementById("title").value = "";
    document.getElementById("priority").value = "";
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        taskList.innerHTML += `
            <tr>
                <td>${task.title}</td>
                <td>${task.priority}</td>
                <td>${task.status}</td>
                <td>${task.createdAt.split("T")[0]}</td>
                <td>
                    <button class="btn btn-sm btn-success" onclick="completeTask(${task.id})">Complete</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    generateDailyReport();
}

function completeTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.status = "Completed";
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function generateDailyReport() {
    let today = new Date().toISOString().split("T")[0];

    let todayTasks = tasks.filter(task =>
        task.createdAt.split("T")[0] === today
    );

    let total = todayTasks.length;
    let completed = todayTasks.filter(t => t.status === "Completed").length;
    let pending = total - completed;
    let percent = total ? ((completed / total) * 100).toFixed(2) : 0;

    document.getElementById("reportData").innerHTML =
        `Date: ${today} | Total: ${total} | Completed: ${completed} | Pending: ${pending} | Completion: ${percent}%`;
}

function downloadReport() {
    let today = new Date().toISOString().split("T")[0];

    let todayTasks = tasks.filter(task =>
        task.createdAt.split("T")[0] === today
    );

    let total = todayTasks.length;
    let completed = todayTasks.filter(t => t.status === "Completed").length;
    let pending = total - completed;
    let percent = total ? ((completed / total) * 100).toFixed(2) : 0;

    let csvContent =
        "Date,Total Tasks,Completed,Pending,Completion %\n" +
        `${today},${total},${completed},${pending},${percent}%`;

    let blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Daily_Report_${today}.csv`;
    link.click();
}

displayTasks();