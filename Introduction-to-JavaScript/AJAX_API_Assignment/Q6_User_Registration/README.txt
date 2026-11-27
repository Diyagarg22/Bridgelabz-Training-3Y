Q6 - USER REGISTRATION WITH DUPLICATE CHECK

Run:
  npx json-server --watch db.json --port 3006

Open index.html using Live Server.
Duplicate check:
  GET http://localhost:3006/users?email=diya%40example.com
Create user:
  POST http://localhost:3006/users

Axios first checks whether the email exists. If it does, the form displays
"Email already registered." Otherwise, it sends a POST request.
