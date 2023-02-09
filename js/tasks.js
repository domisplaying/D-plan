function getProjectTasks(id) {
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "tasks/" + id, true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 0 || response.length > 0) {
            if (response.Count > 0) {
                projectTasks = response.Items
                displayTasks(response.Items);
            }
            else {
                console.log("error")
            }
        }
        else {
            console.log("error")
        }
    }
    request.send();
}

function displayTasks(tasks) {
    console.log(tasks);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed == true) {
            var table2 = document.getElementById("projectCompletedTasks");
            cell2 = '\
            <div class="col mb-4">\
            <div class="card">\
              <div class="card-body">\
                <div class="card-title">' + tasks[i].task_name + '</div>\
                <p class="card-text wrap-it">Status: Completed</p>\
                <p class="card-text wrap-it">Assigned to: ' + tasks[i].assigned + '</p>\
                <p class="card-text wrap-it">Complete by: ' + tasks[i].expected_completion_date + '</p>\
                <p class="card-text wrap-it">Completed on: ' + tasks[i].completion_date + '</p>\
                <div class="row justify-content-center">\
                    <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                    <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectedDeleteTask(\'' + i + '\')">\
                </div>\
              </div>\
            </div>\
            </div>'
            table2.innerHTML += cell2;
        }
        else {
            var table = document.getElementById("projectCollaborator" + tasks[i].assigned);
            cell = '\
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
                        <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                        <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectedDeleteTask(\'' + i + '\')">\
                    </div>\
                  </div>\
                </div>\
                </div>'
            table.innerHTML += cell;

            var table2 = document.getElementById("projectAllTasks");
            cell2 = '\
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
                    <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask" onClick="showTaskDetails(\'' + i + '\')">\
                    <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask" onClick="selectedDeleteTask(\'' + i + '\')">\
                </div>\
              </div>\
            </div>\
            </div>'
            table2.innerHTML += cell2;
        }
    }
}

function addTask() {

    var response = '';

    var jsonData = new Object();
    jsonData.task_name = document.getElementById("addTaskName").value;
    var [year, month, day] = document.getElementById("addTaskECD").value.split('-');
    var date = `${day}/${month}/${year}`;
    jsonData.expected_completion_date = date;
    jsonData.project_id = selectedProject.id;
    jsonData.completion_date = ""; 
    jsonData.completed = false;
    jsonData.assigned = document.getElementById("addAssigned").value; //error

    var request = new XMLHttpRequest();
    request.open("POST", url + "tasks", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response)
        console.log(response.message);
        console.log(typeof (response.message));
        if (response.message == "Task added successfully") {
            $('#taskProject').modal('hide');
            $("#taskProject").trigger("reset");
            window.location = "home.html"
        }
        else {
            alert("Error. Task was not added");
        }
    }
    request.send(JSON.stringify(jsonData))
}

//show details in edit modal
function showTaskDetails(i) {
    selectedTask = projectTasks[i];
    console.log(selectedTask);
    document.getElementById("editTaskName").value = selectedTask.task_name;
    document.getElementById("editAssigned").value = selectedTask.assigned;
    var [day, month, year] = selectedTask.expected_completion_date.split('/');
    var date = `${year}-${month}-${day}`;
    console.log(date)
    document.getElementById("editTaskECD").value = date;
}

function editTask() {
    var response = "";

    var jsonData = new Object();
    jsonData.id = selectedTask.id;
    jsonData.task_name = document.getElementById("editTaskName").value;
    jsonData.project_id = selectedTask.project_id;
    jsonData.assigned = document.getElementById("editAssigned").value;
    jsonData.completed = selectedTask.completed;
    jsonData.completion_date = selectedTask.completion_date;
    var [year, month, day] = document.getElementById("editTaskECD").value.split('-');
    var date = `${day}/${month}/${year}`;
    jsonData.expected_completion_date = date;

    if (jsonData.task_name == "" || jsonData.expected_completion_date == '') {
        alert("Task name and expected completion date is required!"); return;
    }

    var request = new XMLHttpRequest();

    request.open("PUT", url + "tasks", true)
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(jsonData)
        console.log(response.message);
        if (response.message == "Task has been updated successfully") {
            window.location = "home.html"
        } else {
            alert('Unable to update Task.');
        }
    };

    request.send(JSON.stringify(jsonData));

}

function completedTask(i) {
    selectedTask = projectTasks[i];
    var response = "";

    var jsonData = new Object();
    jsonData.id = selectedTask.id;
    jsonData.task_name = selectedTask.task_name;
    jsonData.project_id = selectedTask.project_id;
    jsonData.assigned = selectedTask.assigned;

    jsonData.completed = true;
    var today = new Date();
    var yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();

    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;

    var formattedToday = dd + '/' + mm + '/' + yyyy;
    jsonData.completion_date = formattedToday;

    jsonData.expected_completion_date = selectedTask.expected_completion_date;

    var request = new XMLHttpRequest();

    request.open("PUT", url + "tasks", true)
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(jsonData)
        console.log(response.message);
        if (response.message == "Task has been updated successfully") {
            window.location = "home.html"
        } else {
            alert('Unable to update Task.');
        }
    };

    request.send(JSON.stringify(jsonData));
}

function selectedDeleteTask(i) {
    selectedDeleteTask = i;
}

function deleteTask() {
    var id = projectTasks[selectedDeleteTask].id;
    var response = '';
    var request = new XMLHttpRequest();
    request.open("DELETE", url + "tasks/" + id, true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.message == "Task has been deleted successfully!") {
            window.location = "home.html"
        } else {
            alert('Error. Unable to delete task.');
        }
    }

    request.send();
}