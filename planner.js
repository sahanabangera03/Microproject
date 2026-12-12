
function addTask() {

    let taskInput = document.getElementById("taskInput");

    let taskList = document.getElementById("taskList");

    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a study task!");
    }
    else {

        let li = document.createElement("li");

        li.innerHTML = task;

        let deleteButton = document.createElement("button");

        deleteButton.innerHTML = "Delete";

        deleteButton.onclick = function() {
            li.remove();
        };

        li.appendChild(deleteButton);

        taskList.appendChild(li);

        taskInput.value = "";
    }

}
