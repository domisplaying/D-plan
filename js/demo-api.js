/**
 * D-plan Demo Mode Backend Adapter
 * Provides a localStorage-backed drop-in simulation of the AWS API Gateway + Lambda + DynamoDB
 * backend when USE_DEMO_MODE is enabled in js/main.js.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "dplan_demo_db_v1";

  function todayPlus(days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var yyyy = d.getFullYear();
    return dd + "/" + mm + "/" + yyyy;
  }

  function createSeedData() {
    return {
      accounts: [
        {
          username: "demo",
          email: "demo@dplan.app",
          password: "demo123",
          profile_picture: "images/landing_page.png"
        },
        {
          username: "alex",
          email: "alex@dplan.app",
          password: "password123",
          profile_picture: "images/landing_page.png"
        },
        {
          username: "sarah",
          email: "sarah@dplan.app",
          password: "password123",
          profile_picture: "images/landing_page.png"
        }
      ],
      projects: [
        {
          id: "proj-cloud-capstone",
          project_owner: "demo",
          project_name: "AWS Serverless Tracker",
          collaborators: ["alex", "sarah"],
          description: "Build API Gateway endpoints, Lambda CRUD handlers, and DynamoDB tables for project management.",
          expected_completion_date: todayPlus(14),
          completion_date: "",
          completed: false
        },
        {
          id: "proj-portfolio-refresh",
          project_owner: "demo",
          project_name: "Portfolio Showcase",
          collaborators: ["alex"],
          description: "Deploy interactive demos and update project README documentation across all repositories.",
          expected_completion_date: todayPlus(5),
          completion_date: "",
          completed: false
        },
        {
          id: "proj-aws-setup",
          project_owner: "demo",
          project_name: "DynamoDB Schema Design",
          collaborators: [],
          description: "Designed user_accounts, projects, and tasks tables with partition keys and SNS alerts.",
          expected_completion_date: todayPlus(-10),
          completion_date: todayPlus(-11),
          completed: true
        }
      ],
      tasks: [
        {
          id: "task-1",
          project_id: "proj-cloud-capstone",
          task_name: "Configure API Gateway Authorizer",
          assigned: "demo",
          expected_completion_date: todayPlus(2),
          completion_date: "",
          completed: false
        },
        {
          id: "task-2",
          project_id: "proj-cloud-capstone",
          task_name: "Write DynamoDB CRUD Lambdas",
          assigned: "alex",
          expected_completion_date: todayPlus(4),
          completion_date: "",
          completed: false
        },
        {
          id: "task-3",
          project_id: "proj-cloud-capstone",
          task_name: "Set up SNS Password Reset Topic",
          assigned: "sarah",
          expected_completion_date: todayPlus(6),
          completion_date: "",
          completed: false
        },
        {
          id: "task-4",
          project_id: "proj-cloud-capstone",
          task_name: "Initialize Amplify Static Hosting",
          assigned: "demo",
          expected_completion_date: todayPlus(-2),
          completion_date: todayPlus(-3),
          completed: true
        },
        {
          id: "task-5",
          project_id: "proj-portfolio-refresh",
          task_name: "Verify Demo Mode CRUD Flows",
          assigned: "demo",
          expected_completion_date: todayPlus(3),
          completion_date: "",
          completed: false
        },
        {
          id: "task-6",
          project_id: "proj-aws-setup",
          task_name: "Create user_accounts Table",
          assigned: "demo",
          expected_completion_date: todayPlus(-12),
          completion_date: todayPlus(-12),
          completed: true
        }
      ]
    };
  }

  function loadDb() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      // Ignore storage parse errors and reseed
    }
    var seed = createSeedData();
    saveDb(seed);
    return seed;
  }

  function saveDb(db) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function makeId(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  function parseDmy(dmy) {
    if (!dmy || typeof dmy !== "string") return null;
    var parts = dmy.split("/");
    if (parts.length !== 3) return null;
    return new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
  }

  function handleDemoRequest(method, path, bodyData) {
    var db = loadDb();
    var m = method.toUpperCase();

    // Accounts
    if (m === "GET" && path === "accounts") {
      return { Count: db.accounts.length, Items: db.accounts };
    }
    if (m === "POST" && path === "accounts") {
      var exists = db.accounts.some(function (a) { return a.username === bodyData.username; });
      if (exists) {
        return { message: "Username has already been taken!" };
      }
      db.accounts.push(bodyData);
      saveDb(db);
      return { message: "Account registered successfully" };
    }
    if (m === "PUT" && path === "accounts") {
      for (var i = 0; i < db.accounts.length; i++) {
        if (db.accounts[i].username === bodyData.username) {
          db.accounts[i].email = bodyData.email;
          db.accounts[i].password = bodyData.password;
          db.accounts[i].profile_picture = bodyData.profile_picture;
          saveDb(db);
          global.sessionStorage.setItem("account_details", JSON.stringify(db.accounts[i]));
          return { message: "User has been updated successfully" };
        }
      }
      return { message: "User not found" };
    }
    if (m === "DELETE" && path.indexOf("accounts/") === 0) {
      var delUser = decodeURIComponent(path.slice("accounts/".length));
      db.accounts = db.accounts.filter(function (a) { return a.username !== delUser; });
      saveDb(db);
      return { message: "User has been deleted successfully!" };
    }
    if (m === "POST" && path === "login") {
      var matches = db.accounts.filter(function (a) {
        return a.username === bodyData.username && a.password === bodyData.password;
      });
      return { Count: matches.length, Items: matches };
    }
    if (m === "POST" && path === "reset") {
      for (var r = 0; r < db.accounts.length; r++) {
        if (db.accounts[r].username === bodyData.username && db.accounts[r].email === bodyData.email) {
          var newPass = "demo-" + Math.random().toString(36).slice(2, 8);
          db.accounts[r].password = newPass;
          saveDb(db);
          return { message: "Password has been resetted successfully", demoPassword: newPass };
        }
      }
      return { message: "No existing email or username" };
    }

    // Projects
    if (m === "GET" && path.indexOf("projects/") === 0) {
      var pUser = decodeURIComponent(path.slice("projects/".length));
      var userProjects = db.projects.filter(function (p) {
        if (p.project_owner === pUser) return true;
        return Array.isArray(p.collaborators) && p.collaborators.indexOf(pUser) !== -1;
      });
      return userProjects;
    }
    if (m === "POST" && path === "projects") {
      bodyData.id = makeId("proj");
      if (!Array.isArray(bodyData.collaborators)) bodyData.collaborators = [];
      db.projects.push(bodyData);
      saveDb(db);
      return { message: "Project created successfully" };
    }
    if (m === "PUT" && path === "projects") {
      for (var p = 0; p < db.projects.length; p++) {
        if (db.projects[p].id === bodyData.id) {
          db.projects[p] = bodyData;
          saveDb(db);
          return { message: "Project has been updated successfully" };
        }
      }
      return { message: "Project not found" };
    }
    if (m === "DELETE" && path.indexOf("projects/") === 0) {
      var delProjId = decodeURIComponent(path.slice("projects/".length));
      db.projects = db.projects.filter(function (p) { return p.id !== delProjId; });
      db.tasks = db.tasks.filter(function (t) { return t.project_id !== delProjId; });
      saveDb(db);
      return { message: "Project has been deleted successfully!" };
    }

    // Tasks
    if (m === "GET" && path.indexOf("tasks/") === 0) {
      var projId = decodeURIComponent(path.slice("tasks/".length));
      var projTasks = db.tasks.filter(function (t) { return t.project_id === projId; });
      return { Count: projTasks.length, Items: projTasks };
    }
    if (m === "GET" && path.indexOf("user_tasks/") === 0) {
      var tUser = decodeURIComponent(path.slice("user_tasks/".length));
      var uTasks = db.tasks.filter(function (t) { return t.assigned === tUser && t.completed === false; });
      return { Count: uTasks.length, Items: uTasks };
    }
    if (m === "GET" && path.indexOf("priority_tasks/") === 0) {
      var prioUser = decodeURIComponent(path.slice("priority_tasks/".length));
      var today = new Date();
      var prioTasks = db.tasks.filter(function (t) {
        if (t.assigned !== prioUser || t.completed !== false) return false;
        var ecd = parseDmy(t.expected_completion_date);
        if (!ecd) return false;
        var diffDays = Math.round(Math.abs(ecd - today) / 86400000);
        return diffDays <= 7;
      });
      return prioTasks;
    }
    if (m === "POST" && path === "tasks") {
      bodyData.id = makeId("task");
      db.tasks.push(bodyData);
      saveDb(db);
      return { message: "Task added successfully" };
    }
    if (m === "PUT" && path === "tasks") {
      for (var k = 0; k < db.tasks.length; k++) {
        if (db.tasks[k].id === bodyData.id) {
          db.tasks[k] = bodyData;
          saveDb(db);
          return { message: "Task has been updated successfully" };
        }
      }
      return { message: "Task not found" };
    }
    if (m === "DELETE" && path.indexOf("tasks/") === 0) {
      var delTaskId = decodeURIComponent(path.slice("tasks/".length));
      db.tasks = db.tasks.filter(function (t) { return t.id !== delTaskId; });
      saveDb(db);
      return { message: "Task has been deleted successfully!" };
    }

    return { message: "Unsupported demo route: " + m + " " + path };
  }

  /**
   * Sends a request either to the configured AWS API Gateway endpoint or to the
   * localStorage Demo Mode engine when USE_DEMO_MODE is true.
   */
  global.apiRequest = function (method, path, data, onSuccess, onError) {
    if (global.USE_DEMO_MODE) {
      setTimeout(function () {
        try {
          var res = handleDemoRequest(method, path, data || {});
          if (onSuccess) onSuccess(res);
        } catch (err) {
          if (onError) onError(err);
        }
      }, 20);
      return;
    }

    var request = new XMLHttpRequest();
    request.open(method, global.url + path, true);
    request.setRequestHeader("Authorization", global.authorizationPassword);
    request.onload = function () {
      try {
        var parsed = JSON.parse(request.responseText);
        if (onSuccess) onSuccess(parsed);
      } catch (err) {
        if (onError) onError(err);
      }
    };
    request.onerror = function () {
      if (onError) onError(new Error("Network error calling AWS API Gateway"));
    };
    if (data !== undefined && data !== null) {
      request.send(JSON.stringify(data));
    } else {
      request.send();
    }
  };
})(window);
