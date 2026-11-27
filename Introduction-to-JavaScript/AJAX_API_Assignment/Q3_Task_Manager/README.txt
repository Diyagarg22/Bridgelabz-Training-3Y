Q3 - TASK MANAGER WITH FILTERS

Run:
  npx json-server --watch db.json --port 3003

Open index.html using Live Server.
Examples:
  GET http://localhost:3003/tasks
  GET http://localhost:3003/tasks?priority=high
  GET http://localhost:3003/tasks?completed=true
  PATCH http://localhost:3003/tasks/1

The dropdown reloads tasks using query parameters. Each checkbox sends a
jQuery AJAX PATCH request to update the completed field.
