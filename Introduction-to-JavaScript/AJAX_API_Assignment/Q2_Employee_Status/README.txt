Q2 - EMPLOYEE STATUS DASHBOARD

Run:
  npx json-server --watch db.json --port 3002

Open index.html using Live Server.
Endpoint: GET /employees
Update: PATCH http://localhost:3002/employees/1

Uses XMLHttpRequest for GET and PATCH. The interface updates immediately;
if the PATCH request fails, it restores the previous status and shows an error.
