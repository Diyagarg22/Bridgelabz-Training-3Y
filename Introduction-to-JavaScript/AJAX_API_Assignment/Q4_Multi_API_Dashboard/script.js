const API_BASE = "http://localhost:3004";

async function loadDashboard() {
  const endpoints = [
    fetch(`${API_BASE}/users`),
    fetch(`${API_BASE}/orders`),
    fetch(`${API_BASE}/products`)
  ];

  try {
    // Promise.all starts all three requests together and waits for all of them.
    const responses = await Promise.all(endpoints);
    const failedResponse = responses.some(response => !response.ok);

    // Parse successful responses; a failed endpoint is treated as unavailable.
    const data = await Promise.all(responses.map(response =>
      response.ok ? response.json() : Promise.resolve(null)
    ));

    document.getElementById("users").textContent =
      data[0] ? data[0].length : "—";
    document.getElementById("orders").textContent =
      data[1] ? data[1].length : "—";
    document.getElementById("products").textContent =
      data[2] ? data[2].length : "—";

    if (failedResponse) {
      document.getElementById("warning").textContent =
        "Some data could not be loaded.";
    }
  } catch (error) {
    document.getElementById("warning").textContent =
      "Some data could not be loaded.";
    ["users", "orders", "products"].forEach(id => {
      document.getElementById(id).textContent = "—";
    });
  } finally {
    ["users", "orders", "products"].forEach(id => {
      document.getElementById(id).classList.remove("skeleton");
    });
  }
}

loadDashboard();
