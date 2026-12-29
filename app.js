
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let input = document.querySelector("#taskInput");
let button = document.querySelector("#addBtn");
let taskList = document.querySelector("#taskList");

button.addEventListener("click", function () {

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let newTask = {
        id: Date.now(),
        text: task,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    let li = document.createElement("li");
    li.dataset.id = newTask.id;

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let taskText = document.createElement("span");
    taskText.innerText = task;
    taskText.className = "task-text";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    checkbox.addEventListener("change", function () {

        newTask.completed = checkbox.checked;
        localStorage.setItem("tasks", JSON.stringify(tasks));

        if (checkbox.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }

        updateProgress();
    });

    deleteBtn.addEventListener("click", function () {

        tasks = tasks.filter(function (t) {
            return t.id != newTask.id;
        });

        localStorage.setItem("tasks", JSON.stringify(tasks));
        li.remove();
        updateProgress();
    });

    li.append(checkbox);
    li.append(taskText);
    li.append(deleteBtn);

    taskList.append(li);
    input.value = "";

    updateProgress();
});

function updateProgress() {

    let checkboxes = document.querySelectorAll("input[type='checkbox']");

    let total = checkboxes.length;
    let completed = 0;

    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    let pending = total - completed;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.querySelector("#progress").innerText =
        `progress: ${completed} / ${total}`;

    document.querySelector("#totalTasks").innerText = total;
    document.querySelector("#completedTasks").innerText = completed;
    document.querySelector("#pendingTasks").innerText = pending;
    document.querySelector("#taskProgress").innerText = percentage + "%";
}

function renderTasks() {

    tasks.forEach(function (task) {

        let li = document.createElement("li");
        li.dataset.id = task.id;

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        if (task.completed) {
            li.classList.add("completed");
        }

        let taskText = document.createElement("span");
        taskText.innerText = task.text;
        taskText.className = "task-text";

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));

            if (checkbox.checked) {
                li.classList.add("completed");
            } else {
                li.classList.remove("completed");
            }

            updateProgress();
        });

        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function (t) {
                return t.id != task.id;
            });

            localStorage.setItem("tasks", JSON.stringify(tasks));
            li.remove();
            updateProgress();
        });

        li.append(checkbox);
        li.append(taskText);
        li.append(deleteBtn);

        taskList.append(li);
    });

    updateProgress();
}

renderTasks();
