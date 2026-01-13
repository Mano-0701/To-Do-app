function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let ul = document.getElementById("taskList");
    let li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox" onclick="toggleTask(this)">
        <span>${taskText}</span>
    `;

    ul.appendChild(li);
    taskInput.value = "";
}

function toggleTask(checkbox) {
    let li = checkbox.parentElement;

    if (checkbox.checked) {
        li.classList.add("checked");
    } else {
        li.classList.remove("checked");
    }
}
