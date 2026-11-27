Q4 - MULTI-API DASHBOARD

Run:
  npx json-server --watch db.json --port 3004

Open index.html using Live Server.
Endpoints:
  http://localhost:3004/users
  http://localhost:3004/orders
  http://localhost:3004/products

Fetch and Promise.all load all three endpoints concurrently. Skeleton
placeholders are displayed while loading. If one or more endpoints fail,
the dashboard shows the warning required by the assignment.
