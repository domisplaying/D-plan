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
                    <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask">\
                    <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask">\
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
                        <button class="completeButton">Mark as complete</button>\
                        <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask">\
                        <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask">\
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
                    <button class="completeButton">Mark as complete</button>\
                    <img src="/images/edit.png" class="task-edit" data-toggle="modal" data-target="#editTask">\
                    <img src="/images/delete-icon.jpg" class="task-delete" data-toggle="modal" data-target="#deleteTask">\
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