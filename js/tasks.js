function getProjectTasks(id) {
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "tasks/" +  id, true);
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
        console.log(tasks[i].assigned)
    }
}