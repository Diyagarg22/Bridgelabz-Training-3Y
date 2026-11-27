Q1 - REAL-TIME LIVE SEARCH

Run:
  npx json-server --watch db.json --port 3001

Then open index.html in your browser (or use VS Code Live Server).
Endpoint: GET http://localhost:3001/products?q=watch

Uses jQuery AJAX. The search input sends a GET request with the q query
parameter, displays product image/name/price, shows a loading message,
and handles an empty response.
