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