function getProjectTasks(id) {
    var response = '';
    var request = new XMLHttpRequest();
    request.open("GET", url + "tasks/" +  id, true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 0 || response.length > 0) {
            if (response.Count > 0) {
                console.log(response.Items)
                console.log("It works")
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