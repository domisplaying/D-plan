function getUserTasks() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "user_tasks/" + account_details.username, true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 0 || response.length > 0) {
            if (response.Count > 0) {
                projectTasks = response.Items
                displayUserTasks(response.Items);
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

function displayUserTasks(tasks) {
    var display = document.getElementById("myTasksDisplay");
    display.innerHTML = '';
    for (let i = 0; i < tasks.length; i++) {
        var task_name = tasks[i].task_name;
        var ecd = tasks[i].expected_completion_date;
        var subtasks = tasks[i].Subtasks

        if (subtasks.length < 1) {
            cell = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject">\
              <div class="card-body">\
                <div class="card-title">' + task_name + '</div>\
                <p class="card-text wrap-it">Complete by: ' + ecd + '</p>\
              </div>\
            </div>\
            </div>'
        }
        else {
            cell = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject">\
              <div class="card-body">\
                <div class="card-title">' + task_name + '</div>\
                <p class="card-text wrap-it">Complete by: ' + ecd + '</p>\
                <p class="card-text wrap-it">Subtasks: ' + subtasks + '</p>\
              </div>\
            </div>\
            </div>'
        }
        display.innerHTML += cell
    }
}

function getPriorityTasks() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "priority_tasks/" + account_details.username, true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response)
        if (response.length > 0) {
            displayPriorityTasks(response);
        }
        else {
            console.error("error")
        }
    }
    request.send();
}

function displayPriorityTasks(tasks) {
    var display = document.getElementById("priorityTasksDisplay");
    display.innerHTML = '';
    for (let i = 0; i < tasks.length; i++) {
        var task_name = tasks[i].task_name;
        var ecd = tasks[i].expected_completion_date;
        var subtasks = tasks[i].Subtasks

        if (subtasks.length < 1) {
            cell = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject">\
              <div class="card-body">\
                <div class="card-title">' + task_name + '</div>\
                <p class="card-text wrap-it">Complete by: ' + ecd + '</p>\
              </div>\
            </div>\
            </div>'
        }
        else {
            cell = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject">\
              <div class="card-body">\
                <div class="card-title">' + task_name + '</div>\
                <p class="card-text wrap-it">Complete by: ' + ecd + '</p>\
                <p class="card-text wrap-it">Subtasks: ' + subtasks + '</p>\
              </div>\
            </div>\
            </div>'
        }
        display.innerHTML += cell
    }
}

function getProjectTasks(id) {
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "tasks/" + id, true);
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
                    <button style="width:80px; height: 40px; margin-right:50px">Edit</button>\
                    <button style="width:80px; height: 40px">Delete</button>\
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
                        <button style="width:80px; height: 40px; margin-right:50px">Edit</button>\
                        <button style="width:80px; height: 40px">Delete</button>\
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
                    <button style="width:80px; height: 40px; margin-right:50px">Edit</button>\
                    <button style="width:80px; height: 40px">Delete</button>\
                </div>\
              </div>\
            </div>\
            </div>'
            table2.innerHTML += cell2;
        }
    }
}