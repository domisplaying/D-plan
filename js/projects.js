function createProject() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username;

    var ecdVal = document.getElementById("createProjectECD").value;
    var projectName = document.getElementById("createProjectName").value.trim();
    if (!projectName || !ecdVal) {
        alert("Project name and expected completion date are required!");
        return;
    }

    var [year, month, day] = ecdVal.split("-");
    var jsonData = {
        project_owner: username,
        project_name: projectName,
        expected_completion_date: `${day}/${month}/${year}`,
        description: document.getElementById("createProjectDescription").value,
        completion_date: "",
        completed: false,
        collaborators: createProjectCollaborators
    };

    apiRequest("POST", "projects", jsonData, function (response) {
        if (response.message == "Project created successfully") {
            $("#createProject").modal("hide");
            $("#createProject").trigger("reset");
            window.location = "home.html";
        } else {
            alert("Error. Project was not created");
        }
    });
}

function addCollaborator() {
    var collaborator = document.getElementById("createCollaborator").value.trim();
    if (!collaborator) return;
    var table = document.getElementById("addedUsers");
    table.innerHTML += '\
    <div class="row">\
    <div class="details" style="margin-left: 16px;">' + collaborator + '</div>\
    </div>';
    createProjectCollaborators.push(collaborator);
    document.getElementById("createCollaborator").value = "";
}

function clearCollaborator() {
    var table = document.getElementById("addedUsers");
    table.innerHTML = "";
    createProjectCollaborators = [];
}

function getUserProjects() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    if (!account_details) return;
    var username = account_details.username;

    apiRequest("GET", "projects/" + encodeURIComponent(username), null, function (response) {
        if (Array.isArray(response)) {
            myProjects = response;
            displayProjects(response);
        } else if (response && (response.Count > 0 || response.length > 0)) {
            myProjects = response.Items || response;
            displayProjects(myProjects);
        } else {
            myProjects = [];
            displayProjects([]);
        }
    });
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

        if (!projects[i].collaborators || projects[i].collaborators.length < 1) {
            collaborators = "Nil";
        } else {
            collaborators = projects[i].collaborators.join(", ");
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
              </div>';
            all.innerHTML += cell1;
        } else {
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
            </div>';
            com.innerHTML += cell2;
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
    selectedProject = myProjects[i];

    document.getElementById("showProjectHeader").innerHTML = '<div class="modal-projectName w-100">' + selectedProject.project_name + '</div>\
    <button type="button" class="close" data-dismiss="modal" aria-label="Close">\
    <span aria-hidden="true">&times;</span>';

    var table = document.getElementById("projectCollaborators");
    table.innerHTML = '\
    <div class="title">All Tasks</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectAllTasks" style="margin-left:13.25%; margin-right:13.25%;"></div>\
    <div class="title">' + selectedProject.project_owner + '</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectCollaborator' + selectedProject.project_owner + '" style="margin-left:13.25%; margin-right:13.25%;"></div>';

    if (selectedProject.collaborators && selectedProject.collaborators.length > 0) {
        for (let idx = 0; idx < selectedProject.collaborators.length; idx++) {
            var collab = selectedProject.collaborators[idx];
            var cell = '\
            <div class="title">' + collab + '</div>\
            <hr class="new5">\
            <div class="row row-cols-1 row-cols-md-3" id="projectCollaborator' + collab + '" style="margin-left:13.25%; margin-right:13.25%;"></div>';
            table.innerHTML += cell;
        }
    }
    table.innerHTML += '<div class="title">Completed Tasks</div>\
    <hr class="new5">\
    <div class="row row-cols-1 row-cols-md-3" id="projectCompletedTasks" style="margin-left:13.25%; margin-right:13.25%;"></div>';

    document.getElementById("updateProjectName").value = selectedProject.project_name;
    var [day, month, year] = selectedProject.expected_completion_date.split("/");
    document.getElementById("updateECD").value = `${year}-${month}-${day}`;
    document.getElementById("updateDescription").value = selectedProject.description;

    getProjectTasks(selectedProject.id);
}

function updateProject() {
    var ecdVal = document.getElementById("updateECD").value;
    var projectName = document.getElementById("updateProjectName").value.trim();
    if (projectName == "" || ecdVal == "") {
        alert("Project name and expected completion date is required!"); return;
    }

    var [year, month, day] = ecdVal.split("-");
    var jsonData = {
        id: selectedProject.id,
        project_name: projectName,
        project_owner: selectedProject.project_owner,
        collaborators: selectedProject.collaborators,
        completed: selectedProject.completed,
        completion_date: selectedProject.completion_date,
        expected_completion_date: `${day}/${month}/${year}`,
        description: document.getElementById("updateDescription").value
    };

    apiRequest("PUT", "projects", jsonData, function (response) {
        if (response.message == "Project has been updated successfully") {
            window.location = "home.html";
        } else {
            alert("Unable to update project.");
        }
    });
}

function completedProject() {
    var today = new Date();
    var yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    if (dd < 10) dd = "0" + dd;
    if (mm < 10) mm = "0" + mm;

    var jsonData = {
        id: selectedProject.id,
        project_name: selectedProject.project_name,
        project_owner: selectedProject.project_owner,
        collaborators: selectedProject.collaborators,
        completed: true,
        completion_date: dd + "/" + mm + "/" + yyyy,
        expected_completion_date: selectedProject.expected_completion_date,
        description: selectedProject.description
    };

    apiRequest("PUT", "projects", jsonData, function (response) {
        if (response.message == "Project has been updated successfully") {
            window.location = "home.html";
        } else {
            alert("Unable to update project.");
        }
    });
}

function deleteProject() {
    apiRequest("DELETE", "projects/" + encodeURIComponent(selectedProject.id), null, function (response) {
        if (response.message == "Project has been deleted successfully!") {
            window.location = "home.html";
        } else {
            alert("Error. Unable to delete project.");
        }
    });
}
