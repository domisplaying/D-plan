function createProject() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username

    var response = '';

    var jsonData = new Object();
    jsonData.project_owner = username;
    jsonData.project_name = document.getElementById("createProjectName").value;
    var [year, month, day] = document.getElementById("createProjectECD").value.split('-');
    var date = `${day}/${month}/${year}`;
    jsonData.expected_completion_date = date;
    jsonData.description = document.getElementById("createProjectDescription").value;
    jsonData.completion_date = "";
    jsonData.completed = false;
    jsonData.collaborators = createProjectCollaborators;

    var request = new XMLHttpRequest();
    request.open("POST", url + "projects", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response)
        console.log(response.message);
        console.log(typeof (response.message));
        if (response.message == "Project created successfully") {
            $('#createProject').modal('hide');
            $("#createProject").trigger("reset");
            window.location = "home.html"
        }
        else {
            alert("Error. Project was not created");
        }
    }
    request.send(JSON.stringify(jsonData))
}

function addCollaborator() {
    var collaborator = document.getElementById("createCollaborator").value
    console.log(collaborator)
    var table = document.getElementById("addedUsers")
    table.innerHTML += '\
    <div class="row">\
    <div class="details" style="margin-left: 16px;">' + collaborator + '</div>\
    </div>\
    '
    createProjectCollaborators.push(collaborator)
}

function clearCollaborator() {
    var table = document.getElementById("addedUsers")
    table.innerHTML = ''
    createProjectCollaborators = [];
}

function getUserProjects() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username
    console.log(username);
    var response = '';

    var request = new XMLHttpRequest();
    request.open("GET", url + "projects/" + username, true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 0 || response.length > 0) {
            myProjects = response;
            displayProjects(response);
        }
        else {
            console.log("error");
        }
    }
    request.send();
}

function displayProjects(projects) {
    var all = document.getElementById("allProjectsDisplay");
    var com = document.getElementById("completedProjectsDisplay");
    all.innerHTML = "";
    com.innerHTML = "";
    for (let i = 0; i < projects.length; i++) {
        var project_name = projects[i].project_name;
        var project_owner = projects[i].project_owner;
        var collaborators = projects[i].collaborators;
        var description = projects[i].description;
        var expected_completion_date = projects[i].expected_completion_date;
        var completion_date = projects[i].completion_date;
        var completed = projects[i].completed;

        if (projects[i].collaborators.length < 1) {
            collaborators = "Nil"
        }

        if (!completed) {
            var cell1 = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject" onClick="showProjectDetails(\'' + i + '\')">\
              <div class="card-body">\
                <div class="card-title">' + project_name + '</div>\
                <p class="card-text wrap-it">Description: ' + description + '</p>\
                <p class="card-text wrap-it">Created by: ' + project_owner + '</p>\
                <p class="card-text wrap-it">Collaborators: ' + collaborators + '</p>\
                <p class="card-text wrap-it">Status: Incomplete</p>\
                <p class="card-text wrap-it">Complete by: ' + expected_completion_date + '</p>\
              </div>\
              </div>\
              </div>'
            all.innerHTML += cell1
        }
        else {
            var cell2 = '\
            <div class="col mb-4">\
            <div class="card" href="#" data-toggle="modal" data-target="#showProject" onClick="showProjectDetails(\'' + i + '\')">\
              <div class="card-body">\
                <div class="card-title">' + project_name + '</div>\
                <p class="card-text wrap-it">Description: ' + description + '</p>\
                <p class="card-text wrap-it">Created by: ' + project_owner + '</p>\
                <p class="card-text wrap-it">Collaborators: ' + collaborators + '</p>\
                <p class="card-text wrap-it">Status: Complete</p>\
                <p class="card-text wrap-it">Completed on: ' + completion_date + '</p>\
              </div>\
            </div>\
            </div>'
            com.innerHTML += cell2
        }
    }
    if (all.innerHTML == "") {
        all.innerHTML = "<h1>Start by creating a project</h1>";
    }
    if (com.innerHTML == "") {
        com.innerHTML = "<h1>Completed projects will be displayed here</h1>";
    }
}

function showProjectDetails(i) {
    console.log(myProjects[i]);
    selectedProject = myProjects[i];

    document.getElementById("showProjectHeader").innerHTML = '<div class="modal-projectName w-100">' + selectedProject.project_name + '</div>\
    <button type="button" class="close" data-dismiss="modal" aria-label="Close">\
    <span aria-hidden="true">&times;</span>'

    //show collaborators
    var table = document.getElementById("projectCollaborators")
    table.innerHTML = '\
    <div class="title">All Tasks</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectAllTasks" style="margin-left:13.25%; margin-right:13.25%;"></div>\
    <div class="title">' + selectedProject.project_owner + '</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectCollaborator' + selectedProject.project_owner + '" style="margin-left:13.25%; margin-right:13.25%;"></div>'

    if (selectedProject.collaborators.length > 0) {
        for (let i = 0; i < selectedProject.collaborators.length; i++) {
            console.log(selectedProject.collaborators[i])
            cell = '\
            <div class="title">' + selectedProject.collaborators[i] + '</div>\
            <hr class="new5">\
            <div class="row row-cols-1 row-cols-md-3" id="projectCollaborator' + selectedProject.collaborators[i] + '" style="margin-left:13.25%; margin-right:13.25%;"></div>'
            table.innerHTML += cell
        }
    }
    table.innerHTML += '<div class="title">Completed Tasks</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectCompletedTasks" style="margin-left:13.25%; margin-right:13.25%;"></div>'


    //update modal
    document.getElementById("updateProjectName").value = selectedProject.project_name;

    var [day, month, year] = selectedProject.expected_completion_date.split('/');
    var date = `${year}-${month}-${day}`;

    document.getElementById("updateECD").value = date;

    document.getElementById("updateDescription").value = selectedProject.description;

    getProjectTasks(selectedProject.id);
}

function updateProject() {
    var response = "";

    var jsonData = new Object();
    jsonData.id = selectedProject.id;
    jsonData.project_name = document.getElementById("updateProjectName").value;
    jsonData.project_owner = selectedProject.project_owner;
    jsonData.collaborators = selectedProject.collaborators;
    jsonData.completed = selectedProject.completed;
    jsonData.completion_date = selectedProject.completion_date;
    var [year, month, day] = document.getElementById("updateECD").value.split('-');
    var date = `${day}/${month}/${year}`;
    jsonData.expected_completion_date = date;
    jsonData.description = document.getElementById("updateDescription").value;

    if (jsonData.project_name == "" || jsonData.expected_completion_date == '') {
        alert("Project name and expected completion date is required!"); return;
    }

    var request = new XMLHttpRequest();

    request.open("PUT", url + "projects", true)
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(jsonData)
        console.log(url + "projects");
        console.log(response.message);
        if (response.message == "Project has been updated successfully") {
            window.location = "home.html"
        } else {
            alert('Unable to update project.');
        }
    };

    request.send(JSON.stringify(jsonData));
}

function completedProject() {
    console.log(selectedProject)
    console.log()
    var response = "";

    var jsonData = new Object();
    jsonData.id = selectedProject.id;
    jsonData.project_name = selectedProject.project_name;
    jsonData.project_owner = selectedProject.project_owner;
    jsonData.collaborators = selectedProject.collaborators;

    jsonData.completed = true;
    var today = new Date();
    var yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();

    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;

    var formattedToday = dd + '/' + mm + '/' + yyyy;
    jsonData.completion_date = formattedToday;

    jsonData.expected_completion_date = selectedProject.expected_completion_date;
    jsonData.description = selectedProject.description;

    var request = new XMLHttpRequest();

    request.open("PUT", url + "projects", true)
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.message == "Project has been updated successfully") {
            window.location = "home.html"
        } else {
            alert('Unable to update project.');
        }
    };

    request.send(JSON.stringify(jsonData));
}

function deleteProject() {
    console.log(selectedProject);

    var response = '';
    var request = new XMLHttpRequest();
    request.open("DELETE", url + "projects/" + selectedProject.id, true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.message == "Project has been deleted successfully!") {
            window.location = "home.html"
        } else {
            alert('Error. Unable to delete project.');
        }
    }

    request.send();
}