Q5 - COLLEGE TIMETABLE VIEWER

Run:
  npx json-server --watch db.json --port 3005

Open index.html using Live Server.
Example endpoint:
  http://localhost:3005/timetable?day=Monday

Choose a weekday from the dropdown. Fetch requests the selected day's
classes and dynamically renders subject, faculty, and time. Days without
records display: No classes today.
