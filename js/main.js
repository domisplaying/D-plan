const url = "https://hpkd7itphd.execute-api.us-east-1.amazonaws.com/"

var myProjects = [];
var projectTasks = [];
var selectedProject;
var createProjectCollaborators = [];

function setNavBar() {
  var account_details = JSON.parse(sessionStorage.getItem("account_details"));

  // Only people logged in can go to the home page
  if (account_details == null) {
    window.location = "index.html"
  }

  document.getElementById("navbar").innerHTML = '\
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">\
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">\
      <span class="navbar-toggler-icon"></span>\
    </button>\
    <div class="navbar-brand" href="#" style="font-size:25px">\
    <img src="/images/landing_page.png" width="30" height="30" class="d-inline-block align-top" alt="">\
    D-plan\
    </div>\
    <div class="collapse navbar-collapse" id="navbarText">\
      <ul class="navbar-nav mr-auto">\
        <li class="nav-item">\
        <a class="nav-link" href="home.html" style="font-size:25px">Projects</a>\
      </li>\
      <li class="nav-item">\
        <a class="nav-link" href="tasks.html" style="font-size:25px">Tasks</a>\
      </li>\
      </ul>\
      <a class="nav-link" href="#" data-toggle="modal" data-target="#profile" style="font-size:25px">' + account_details.username + '</a>\
    </div>\
  </nav>'
}

