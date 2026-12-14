function getProjectTasks(id) {
    apiRequest("GET", "tasks/" + encodeURIComponent(id), null, function (response) {
        if (response && (response.Count > 0 || response.length > 0)) {
            projectTasks = response.Items || response;
            displayTasks(projectTasks);
        } else {
            projectTasks = [];
        }
    });
}

function displayTasks(tasks) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed == true) {
            var table2 = document.getElementById("projectCompletedTasks");
            var cell2 = '\
            <div class="col mb-4">\
            <div class="card">\
              <div class="card-body">\
                <div class="card-title">' + tasks[i].task_name + '</div>\
                <p class="card-text wrap-it">Status: Completed</p>\
                <p class="card-text wrap-it">Assigned to: ' + tasks[i].assigned + '</p>\
                <p class="card-text wrap-it">Complete by: ' + tasks[i].expected_completion_date + '</p>\
                <p class="card-text wrap-it">Completed on: ' + tasks[i].completion_date + '</p>\
                <div class="row justify-content-center">\
                    <img src="images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                    <img src="images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectTaskForDelete(\'' + i + '\')">\
                </div>\
              </div>\
            </div>\
            </div>';
            if (table2) table2.innerHTML += cell2;
        } else {
            var table = document.getElementById("projectCollaborator" + tasks[i].assigned);
            var cell = '\
                <div class="col mb-4">\
                <div class="card">\
                  <div class="card-body">\
                    <div class="card-title">' + tasks[i].task_name + '</div>\
                    <p class="card-text wrap-it">Status: Incomplete</p>\
                    <p class="card-text wrap-it">Assigned to: ' + tasks[i].assigned + '</p>\
                    <p class="card-text wrap-it">Complete by: ' + tasks[i].expected_completion_date + '</p>\
                    <p class="card-text wrap-it">Completed on: --</p>\
                    <div class="row justify-content-center">\
                        <button class="completeButton" onClick="completedTask(\'' + i + '\')">Mark as complete</button>\
                        <img src="images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                        <img src="images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectTaskForDelete(\'' + i + '\')">\
                    </div>\
                  </div>\
                </div>\
                </div>';
            if (table) table.innerHTML += cell;

            var allTasksTable = document.getElementById("projectAllTasks");
            var allCell = '\
            <div class="col mb-4">\
            <div class="card">\
              <div class="card-body">\
                <div class="card-title">' + tasks[i].task_name + '</div>\
                <p class="card-text wrap-it">Status: Incomplete</p>\
                <p class="card-text wrap-it">Assigned to: ' + tasks[i].assigned + '</p>\
                <p class="card-text wrap-it">Complete by: ' + tasks[i].expected_completion_date + '</p>\
                <p class="card-text wrap-it">Completed on: --</p>\
                <div class="row justify-content-center">\
                    <button class="completeButton" onClick="completedTask(\'' + i + '\')">Mark as complete</button>\
                    <img src="images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                    <img src="images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectTaskForDelete(\'' + i + '\')">\
                </div>\
              </div>\
            </div>\
            </div>';
            if (allTasksTable) allTasksTable.innerHTML += allCell;
        }
    }
}

function getUserTasks() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    if (!account_details) return;
    var container = document.getElementById("myTasksDisplay");
    if (!container) return;

    apiRequest("GET", "user_tasks/" + encodeURIComponent(account_details.username), null, function (response) {
        var items = (response && response.Items) ? response.Items : (Array.isArray(response) ? response : []);
        renderTaskPageList(container, items, "No incomplete tasks assigned to you.");
    });
}

function getPriorityTasks() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    if (!account_details) return;
    var container = document.getElementById("priorityTasksDisplay");
    if (!container) return;

    apiRequest("GET", "priority_tasks/" + encodeURIComponent(account_details.username), null, function (response) {
        var items = Array.isArray(response) ? response : (response && response.Items ? response.Items : []);
        renderTaskPageList(container, items, "No tasks due within the next 7 days.");
    });
}

function renderTaskPageList(container, items, emptyText) {
    container.innerHTML = "";
    if (!items || items.length === 0) {
        container.innerHTML = "<h1>" + emptyText + "</h1>";
        return;
    }
    for (let i = 0; i < items.length; i++) {
        container.innerHTML += '\
        <div class="col mb-4">\
          <div class="card">\
            <div class="card-body">\
              <div class="card-title">' + items[i].task_name + '</div>\
              <p class="card-text wrap-it">Assigned to: ' + items[i].assigned + '</p>\
              <p class="card-text wrap-it">Complete by: ' + items[i].expected_completion_date + '</p>\
              <p class="card-text wrap-it">Status: ' + (items[i].completed ? "Completed" : "Incomplete") + '</p>\
            </div>\
          </div>\
        </div>';
    }
}

function addTask() {
    var taskName = document.getElementById("addTaskName").value.trim();
    var ecdVal = document.getElementById("addTaskECD").value;
    var assigned = document.getElementById("addAssigned").value.trim();
    if (!taskName || !ecdVal || !assigned) {
        alert("Please fill in task name, assignee, and due date.");
        return;
    }

    var [year, month, day] = ecdVal.split("-");
    var jsonData = {
        task_name: taskName,
        expected_completion_date: `${day}/${month}/${year}`,
        project_id: selectedProject.id,
        completion_date: "",
        completed: false,
        assigned: assigned
    };

    apiRequest("POST", "tasks", jsonData, function (response) {
        if (response.message == "Task added successfully") {
            $("#addTask").modal("hide");
            window.location = "home.html";
        } else {
            alert("Error. Task was not added");
        }
    });
}

function showTaskDetails(i) {
    selectedTask = projectTasks[i];
    document.getElementById("editTaskName").value = selectedTask.task_name;
    document.getElementById("editAssigned").value = selectedTask.assigned;
    var [day, month, year] = selectedTask.expected_completion_date.split("/");
    document.getElementById("editTaskECD").value = `${year}-${month}-${day}`;
}

function editTask() {
    var taskName = document.getElementById("editTaskName").value.trim();
    var ecdVal = document.getElementById("editTaskECD").value;
    if (taskName == "" || ecdVal == "") {
        alert("Task name and expected completion date is required!"); return;
    }

    var [year, month, day] = ecdVal.split("-");
    var jsonData = {
        id: selectedTask.id,
        task_name: taskName,
        project_id: selectedTask.project_id,
        assigned: document.getElementById("editAssigned").value,
        completed: selectedTask.completed,
        completion_date: selectedTask.completion_date,
        expected_completion_date: `${day}/${month}/${year}`
    };

    apiRequest("PUT", "tasks", jsonData, function (response) {
        if (response.message == "Task has been updated successfully") {
            window.location = "home.html";
        } else {
            alert("Unable to update Task.");
        }
    });
}

function completedTask(i) {
    selectedTask = projectTasks[i];
    var today = new Date();
    var yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    if (dd < 10) dd = "0" + dd;
    if (mm < 10) mm = "0" + mm;

    var jsonData = {
        id: selectedTask.id,
        task_name: selectedTask.task_name,
        project_id: selectedTask.project_id,
        assigned: selectedTask.assigned,
        completed: true,
        completion_date: dd + "/" + mm + "/" + yyyy,
        expected_completion_date: selectedTask.expected_completion_date
    };

    apiRequest("PUT", "tasks", jsonData, function (response) {
        if (response.message == "Task has been updated successfully") {
            window.location = "home.html";
        } else {
            alert("Unable to update Task.");
        }
    });
}

function selectTaskForDelete(i) {
    selectedDeleteTaskIndex = i;
}

function deleteTask() {
    var id = projectTasks[selectedDeleteTaskIndex].id;
    apiRequest("DELETE", "tasks/" + encodeURIComponent(id), null, function (response) {
        if (response.message == "Task has been deleted successfully!") {
            window.location = "home.html";
        } else {
            alert("Error. Unable to delete task.");
        }
    });
}
