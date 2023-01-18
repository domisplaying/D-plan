const url = "https://hpkd7itphd.execute-api.us-east-1.amazonaws.com"

function registerUser() {
    var response = '';

    var jsonData = new Object();
    jsonData.username = document.getElementById("registerUsername").value;
    jsonData.email = document.getElementById("registerEmail").value;
    jsonData.password = document.getElementById("registerPassword").value;

    if (jsonData.username == '' || jsonData.email == '' || jsonData.password == '') {
        alert("Fill in all the fields"); return;
    }

    if (jsonData.password != document.getElementById("registerConfirmPassword").value) {
        alert("Passwords do not match"); return;
    }

    var request = new XMLHttpRequest();
    request.open("POST", url + "/accounts", true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response)
        console.log(response.message);
        console.log(typeof(response.message));
        if (response.message == "Account registered successfully") {
            $('#registerForm').modal('hide');
            $("#registerForm").trigger("reset");
            $('#registerSuccess').modal('show');
        }
        else {
            alert("Username has already been taken!");
        }
    }
    request.send(JSON.stringify(jsonData))
}

function loginUser() {
    var response = '';

    var jsonData = new Object();
    jsonData.username = document.getElementById("loginUsername").value;
    jsonData.password = document.getElementById("loginPassword").value;

    if (jsonData.username == '' || jsonData.password == '') {
        alert("Fill in all the fields"); return;
    }

    var request = new XMLHttpRequest();
    request.open("POST", url + "/login", true);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count == 1 || response.length == 1) {
            if (response.Count == 1) {
                sessionStorage.setItem("username", jsonData.username)
            }
            $('#loginForm').modal('hide');
            $("#loginForm").trigger("reset");
            window.location = "home.html"
        }
        else {
            alert("Incorrect username or password");
        }
    }
    request.send(JSON.stringify(jsonData))
}