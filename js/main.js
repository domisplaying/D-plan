const url = "https://hpkd7itphd.execute-api.us-east-1.amazonaws.com/"

var myProjects = [];
var projectTasks = [];
var selectedProject;

function setNavBar() {
  var account_details = JSON.parse(sessionStorage.getItem("account_details"));

  // Only people logged in can go to the home page
  if (account_details == null) {
    window.location = "index.html"
  }

  document.getElementById("navbar").innerHTML = '\
    <nav class="navbar navbar-expand-lg navbar-light bg-light">\
    <button class="btn btn-secondary btn-sm dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">My Projects</button>\
      <div class="dropdown-menu"></div>\
    </div>\
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">\
      <span class="navbar-toggler-icon"></span>\
    </button>\
    <div class="collapse navbar-collapse" id="navbarText">\
      <ul class="navbar-nav mr-auto">\
        <li class="nav-item active">\
          <a class="nav-link" href="home.html">Home <span class="sr-only">(current)</span></a>\
        </li>\
        <li class="nav-item">\
        <a class="nav-link" href="#">Projects</a>\
      </li>\
      <li class="nav-item">\
        <a class="nav-link" href="tasks.html">Tasks</a>\
      </li>\
        <li class="nav-item">\
          <a class="nav-link" href="#">Connect</a>\
        </li>\
      </ul>\
      <a class="nav-link" href="#" data-toggle="modal" data-target="#profile">' + account_details.username + '</a>\
    </div>\
  </nav>'
}

