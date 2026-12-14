function registerUser() {
    var jsonData = {};
    jsonData.username = document.getElementById("registerUsername").value.trim();
    jsonData.email = document.getElementById("registerEmail").value.trim();
    jsonData.password = document.getElementById("registerPassword").value;
    jsonData.profile_picture = "images/landing_page.png";

    if (jsonData.username == "" || jsonData.email == "" || jsonData.password == "") {
        alert("Fill in all the fields"); return;
    }

    if (jsonData.password != document.getElementById("registerConfirmPassword").value) {
        alert("Passwords do not match"); return;
    }

    apiRequest("POST", "accounts", jsonData, function (response) {
        if (response.message == "Account registered successfully") {
            $("#registerForm").modal("hide");
            $("#registerForm").trigger("reset");
            $("#registerSuccess").modal("show");
        } else {
            alert(response.message || "Username has already been taken!");
        }
    });
}

function loginUser() {
    var jsonData = {};
    jsonData.username = document.getElementById("loginUsername").value.trim();
    jsonData.password = document.getElementById("loginPassword").value;

    if (jsonData.username == "" || jsonData.password == "") {
        alert("Fill in all the fields"); return;
    }

    apiRequest("POST", "login", jsonData, function (response) {
        if (response.Count == 1 || response.length == 1) {
            if (response.Count == 1) {
                sessionStorage.setItem("account_details", JSON.stringify(response.Items[0]));
            }
            $("#loginForm").modal("hide");
            $("#loginForm").trigger("reset");
            window.location = "home.html";
        } else {
            alert("Incorrect username or password");
        }
    });
}

function fillAndLoginDemo() {
    document.getElementById("loginUsername").value = "demo";
    document.getElementById("loginPassword").value = "demo123";
    loginUser();
}

function resetPassword() {
    var jsonData = {};
    jsonData.username = document.getElementById("resetUsername").value.trim();
    jsonData.email = document.getElementById("resetEmail").value.trim();

    if (jsonData.username == "" || jsonData.email == "") {
        alert("Fill in all the fields"); return;
    }

    apiRequest("POST", "reset", jsonData, function (response) {
        if (response.message == "Password has been resetted successfully") {
            if (response.demoPassword) {
                alert("Demo Mode: your temporary password is " + response.demoPassword);
            }
            window.location = "index.html";
        } else {
            alert("Error. Invalid username or email");
        }
    });
}

function getAllUsers() {
    // Display all users as possible collaborators when creating a project
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    if (!account_details) return;
    var table = document.getElementById("users");
    if (!table) return;
    table.innerHTML = "";

    apiRequest("GET", "accounts", null, function (response) {
        if (response.Count > 1 || response.length > 1) {
            if (response.Count > 1) {
                for (let i = 0; i < response.Items.length; i++) {
                    if (response.Items[i].username !== account_details.username) {
                        table.innerHTML += '<option value="' + response.Items[i].username + '">';
                    }
                }
            }
        }
    });
}

function getProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    if (!account_details) return;
    document.getElementById("profileEmail").value = account_details.email;
    document.getElementById("profilePassword").value = account_details.password;
    document.getElementById("profileUsername").innerHTML = '<span class="details">' + account_details.username + "</span>";
}

function updateProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var jsonData = {};
    jsonData.username = account_details.username;
    jsonData.email = document.getElementById("profileEmail").value;
    jsonData.password = document.getElementById("profilePassword").value;
    jsonData.profile_picture = account_details.profile_picture;

    if (jsonData.email == "" || jsonData.password == "" || document.getElementById("profileConfirmPassword").value == "") {
        alert("All fields are required!"); return;
    }
    if (jsonData.password !== document.getElementById("profileConfirmPassword").value) {
        alert("Passwords do not match!"); return;
    }

    apiRequest("PUT", "accounts", jsonData, function (response) {
        if (response.message == "User has been updated successfully") {
            sessionStorage.setItem("account_details", JSON.stringify(jsonData));
            alert("User has been updated successfully");
        } else {
            alert("Error. Unable to update profile.");
        }
    });
}

function deleteProfile() {
    var account_details = JSON.parse(sessionStorage.getItem("account_details"));
    var username = account_details.username;

    apiRequest("DELETE", "accounts/" + encodeURIComponent(username), null, function (response) {
        if (response.message == "User has been deleted successfully!") {
            sessionStorage.removeItem("account_details");
            window.location = "index.html";
        } else {
            alert("Error. Unable to delete Account.");
        }
    });
}

function logout() {
    sessionStorage.removeItem("account_details");
    window.location = "index.html";
}
