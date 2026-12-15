
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.onclick = function () {
        completeTask(li);
    };

    li.appendChild(completeBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function removeTask() {
    let taskList = document.getElementById("taskList");
    let tasks = taskList.getElementsByTagName("li");
    if (tasks.length > 0) {
        taskList.removeChild(tasks[tasks.length - 1]);
    }
}

function completeTask(li) {
    li.style.textDecoration = "line-through";
}