function createProject() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username

    var response = '';

    var jsonData = new Object();
    jsonData.project_owner = username;
    jsonData.project_name = document.getElementById("createProjectName").value;
    jsonData.expected_completion_date = document.getElementById("createProjectECD").value;
    jsonData.description = document.getElementById("createProjectDescription").value;
    jsonData.completion_date = "";
    jsonData.completed = false;
    jsonData.collaborators = [];

    var request = new XMLHttpRequest();
    request.open("POST", url + "projects", true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response)
        console.log(response.message);
        console.log(typeof(response.message));
        if (response.message == "Project created successfully") {
            $('#createProject').modal('hide');
            $("#createProject").trigger("reset");
            window.reload();
        }
        else {
            alert("Error. Project was not created");
        }
    }
    request.send(JSON.stringify(jsonData))
}

function getUserProjects() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username
    console.log(username);
    var response = '';

    var request = new XMLHttpRequest();
    request.open("GET", url + "projects/" +  username, true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 0 || response.length > 0) {
            if (response.Count > 0) {
                displayProjects(response.Items);
            }
            else {
                console.log("error");
            }
        }
        else {
            console.log("error");
        }
    }
    request.send();
}

function displayProjects(projects) {
    var card = document.getElementById("allProjectsDisplay");
    card.innerHTML = "";
    for (let i = 0; i < projects.length; i++) {
        console.log(projects[i]);
        var project_name = projects[i].project_name;
        var description = projects[i].description;
        var expected_completion_date = projects[i].expected_completion_date;
        var completion_date = projects[i].completion_date;

        //if (completion_date != "") {
            var cell = '<swiper-slide>\
            <div class="card" style="width: 300px; height: 450px">\
              <div class="card-body">\
                <div class="card-title">' + project_name + '</div>\
                <p class="card-text wrap-it">Description: ' + description + '</p>\
                <p class="card-text wrap-it">Completed percent: </p>\
                <p class="card-text wrap-it">Complete by: ' + expected_completion_date + '</p>\
                <div style="text-align:center">\
                    <button class="myButton">Open</button>\
                </div>\
              </div>\
            </div>\
          </swiper-slide>'
            card.insertAdjacentHTML('afterbegin', cell)
        //}
        //else {

        //}
    }
}