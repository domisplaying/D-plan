// Set USE_DEMO_MODE = false and provide your live API Gateway Invoke URL to connect to AWS Lambda + DynamoDB.
var USE_DEMO_MODE = true;
const url = "";
const authorizationPassword = "123";

var myProjects = [];
var projectTasks = [];
var selectedProject;
var selectedTask;
var selectedDeleteTaskIndex;
var createProjectCollaborators = [];

function setNavBar() {
  var account_details = JSON.parse(sessionStorage.getItem("account_details"));

  // Only people logged in can go to the home page
  if (account_details == null) {
    window.location = "index.html";
    return;
  }

  var demoBadge = USE_DEMO_MODE
    ? '<span class="badge badge-info ml-2" style="font-size:12px;vertical-align:middle;">Demo Mode</span>'
    : "";

  document.getElementById("navbar").innerHTML = '\
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">\
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">\
      <span class="navbar-toggler-icon"></span>\
    </button>\
    <a class="navbar-brand" href="home.html" style="font-size:25px">\
    <img src="images/landing_page.png" width="30" height="30" class="d-inline-block align-top" alt="D-plan logo">\
    D-plan ' + demoBadge + '\
    </a>\
    <div class="collapse navbar-collapse" id="navbarText">\
      <ul class="navbar-nav mr-auto">\
        <li class="nav-item">\
        <a class="nav-link" href="home.html" style="font-size:22px">Projects</a>\
      </li>\
      <li class="nav-item">\
        <a class="nav-link" href="tasks.html" style="font-size:22px">My Tasks</a>\
      </li>\
      </ul>\
      <a class="nav-link" href="#" data-toggle="modal" data-target="#profile" style="font-size:22px">' + account_details.username + '</a>\
    </div>\
  </nav>';
}

