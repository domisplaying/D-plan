function registerUser() {
    var response = '';

    var jsonData = new Object();
    jsonData.username = document.getElementById("registerUsername").value;
    jsonData.email = document.getElementById("registerEmail").value;
    jsonData.password = document.getElementById("registerPassword").value;
    jsonData.profile_picture = "Link"

    if (jsonData.username == '' || jsonData.email == '' || jsonData.password == '') {
        alert("Fill in all the fields"); return;
    }

    if (jsonData.password != document.getElementById("registerConfirmPassword").value) {
        alert("Passwords do not match"); return;
    }

    var request = new XMLHttpRequest();
    request.open("POST", url + "accounts", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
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
    request.open("POST", url + "login", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count == 1 || response.length == 1) {
            if (response.Count == 1) {
                sessionStorage.setItem("account_details", JSON.stringify(response.Items[0]));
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

function resetPassword() {
    var response = '';

    var jsonData = new Object();
    jsonData.username = document.getElementById("resetUsername").value;
    jsonData.email = document.getElementById("resetEmail").value;

    if (jsonData.username == '' || jsonData.email == '') {
        alert("Fill in all the fields"); return;
    }

    var request = new XMLHttpRequest();
    request.open("POST", url + "reset", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.message == "Password has been resetted successfully") {
            window.location = "index.html"
        } else {
            alert('Error. Invalid username or email');
        }
    }
    request.send(JSON.stringify(jsonData))
}

function getAllUsers() {
    //display all users when a project is being created (when creating a project, list the possible collaborators)
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var table = document.getElementById("users")
    table.innerHTML = ''
    var response = '';

    var request = new XMLHttpRequest();
    request.open("GET", url + "accounts", true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function () {
        response = JSON.parse(request.responseText);
        if (response.Count > 1 || response.length > 1) {
            if (response.Count > 1) {
                for (let i = 0; i < response.Items.length; i++) {
                    if (response.Items[i].username == account_details.username) {
                    }
                    else {
                        console.log(response.Items[i].username)
                        cell = '<option value="' + response.Items[i].username + '">'
                        table.innerHTML += cell;
                    }
                }
            }
        }
        else {
            console.error("GetAllUsers function")
        }
    }
    request.send()
}

function getProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    document.getElementById("profileEmail").value = account_details.email;
    document.getElementById("profilePassword").value = account_details.password;

    document.getElementById("profileUsername").innerHTML = '<span class="details">'+ account_details.username + '</span>'
}

function updateProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var response = "";

    var jsonData = new Object();
    jsonData.username = account_details.username
    jsonData.email = document.getElementById("profileEmail").value
    jsonData.password = document.getElementById("profilePassword").value
    jsonData.profile_picture = account_details.profile_picture

    if (jsonData.email == "" || jsonData.password == '' || document.getElementById("profileConfirmPassword").value == '') {
        alert("All fields are required!"); return;
    }

    var request = new XMLHttpRequest();

    request.open("PUT", url + "accounts", true)
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function() {
        response = JSON.parse(request.responseText); 
        if (response.message == "User has been updated successfully") {
            alert("User has been updated successfully")
        } else {
            alert('Error. Unable to update profile.');
        }
    };

    request.send(JSON.stringify(jsonData));
}

function deleteProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username
    console.log(username)
    var response = '';

    var request = new XMLHttpRequest();
    request.open("DELETE", url + "accounts/" +  username, true);
    request.setRequestHeader("Authorization", authorizationPassword);
    request.onload = function() {
        response = JSON.parse(request.responseText); 
        if (response.message == "User has been deleted successfully!") {
            sessionStorage.removeItem("account_details");
            window.location = "index.html"
        } else {
            alert('Error. Unable to delete Account.');
        }
    }

    request.send();
}

function logout() {
    sessionStorage.removeItem("account_details");
    window.location = "index.html"
}