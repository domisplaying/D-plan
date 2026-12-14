# D-plan

A cloud-backed project and task planning web application that helps individuals and teams organize projects, assign collaborators, track deadlines, and monitor task completion.

**Live Demo:** [https://d-plan.onrender.com/](https://d-plan.onrender.com/)

> **Interactive Browser Demo Mode:** Because the original university AWS API Gateway / DynamoDB environment is no longer active, `D-plan` ships with an automatic `localStorage` **Demo Mode** (`USE_DEMO_MODE = true` in [`js/main.js`](js/main.js)) so every login, project, collaborator, and task CRUD flow works immediately in any browser.

## Context

Originally built for the Temasek Polytechnic Year 2 **CADV (Cloud Application Development)** module, focused on designing a serverless web application powered by AWS cloud services.

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6), Bootstrap 3/4, jQuery |
| **Cloud Backend (Original)** | AWS API Gateway, AWS Lambda (Node.js + `aws-sdk` + `uuid`), Amazon DynamoDB |
| **Cloud Auth & Notifications** | Custom Lambda Authorizer, Amazon SNS (password reset alerts), Amazon CloudWatch |
| **Browser Demo Fallback** | `js/demo-api.js` (`localStorage` + `sessionStorage` state engine) |
| **Deployment & Hosting** | Render Static Site via [`render.yaml`](render.yaml) (originally AWS Amplify) |

## How It Works

### 1. User Accounts & Authentication (`index.html`, `js/accounts.js`, `user_accounts_crud`)
- Users can register, sign in, reset passwords, and update or delete their profile.
- In AWS mode, requests hit `POST /accounts`, `POST /login`, `PUT /accounts`, `DELETE /accounts/{username}`, and `POST /reset`, validated by a custom Lambda Authorizer (`d-plan-authorization`) and backed by the `user_accounts` DynamoDB table + Amazon SNS email notifications.
- In Demo Mode, `js/demo-api.js` seeds sample users (`demo`, `alex`, `sarah`) and persists new accounts in `localStorage`.

### 2. Project & Collaborator Management (`home.html`, `js/projects.js`, `projects_crud`)
- Authenticated users view active and completed projects split across **All Projects** and **Completed Projects** sections.
- Creating a project (`POST /projects`) generates a UUID, records `project_owner`, `collaborators`, `expected_completion_date`, and `description`, and shares visibility with every listed collaborator.
- Users can edit details, mark a project complete (`completed: true` with today's completion date), or delete it (`DELETE /projects/{id}`).

### 3. Task Assignment & Priority Tracking (`tasks.html`, `js/tasks.js`, `tasks_crud`)
- Opening any project modal displays **All Tasks**, per-collaborator task columns, and **Completed Tasks**.
- The **My Tasks** page (`tasks.html`) fetches incomplete tasks assigned to the logged-in user (`GET /user_tasks/{username}`) and highlights urgent tasks due within 7 days (`GET /priority_tasks/{username}`).

## Demo Credentials

Click **Try Demo Account** inside the login modal on `index.html`, or sign in with:
- **Username:** `demo`
- **Password:** `demo123`

## Deployment on Render

This project is configured for one-click static hosting on **Render** via [`render.yaml`](render.yaml):

- **Runtime:** `static` (`staticPublishPath: .`)
- **Demo Mode:** Enabled by default so visitors can test all workflows without provisioning AWS resources.

Want to deploy your own copy? Use Render's Blueprint deploy link:  
[Deploy to Render](https://render.com/deploy?repo=https://github.com/domisplaying/D-plan)

## Project Structure

```text
D-plan/
├── index.html             # Landing page with Login, Register, and Reset Password modals
├── home.html              # Main projects dashboard & task board modals
├── tasks.html             # Personal & due-soon ("priority") tasks view
├── css/
│   ├── landing.css        # Landing screen styling
│   ├── home.css           # Dashboard & card layout styling
│   └── modal.css          # Modal form styling
├── js/
│   ├── main.js            # Demo/AWS mode config, shared state & navbar renderer
│   ├── demo-api.js        # localStorage-backed API adapter for Demo Mode
│   ├── accounts.js        # Account registration, login, profile & password reset
│   ├── projects.js        # Project & collaborator CRUD operations
│   └── tasks.js           # Task CRUD & priority task filtering
├── images/                # UI icons & backgrounds
├── Lambda functions/      # Packaged AWS Lambda Node.js handlers (Auth, Accounts, Projects, Tasks)
└── render.yaml            # Render Static Site Blueprint configuration
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/domisplaying/D-plan.git
   cd D-plan
   ```

2. Serve the static folder with any local HTTP server (for example):
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```

3. Open the local URL in your browser, click **Get started**, and click **Try Demo Account** (or enter `demo` / `demo123`).

*(Optional AWS Mode: To connect to your own AWS API Gateway + Lambda + DynamoDB deployment, set `USE_DEMO_MODE = false`, `url`, and `authorizationPassword` in `js/main.js`.)*
