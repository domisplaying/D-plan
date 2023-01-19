function setNavBar() {
    var username = sessionStorage.getItem("username");

    var response = "";
    var request = new XMLHttpRequest();

    request.open("GET", url + "/accounts/" + username, true);
    request.onload = function() {
        response = JSON.parse(request.responseText);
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
              <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>\
            </li>\
            <li class="nav-item">\
              <a class="nav-link" href="#">Connect</a>\
            </li>\
          </ul>\
          <a class="navbar-text" href="#" data-toggle="modal" data-target="#profile">' + response.Items[0].username + '</a>\
        </div>\
      </nav>'
    }
    request.send();
}